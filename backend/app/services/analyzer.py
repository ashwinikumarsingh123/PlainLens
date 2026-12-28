from fastapi import HTTPException, status
from google import genai
from google.genai import errors as genai_errors
from google.genai import types

from app.config import Settings
from app.schemas import AnalysisResponse, Language

LANGUAGE_INSTRUCTIONS: dict[Language, str] = {
    "english": (
        "Write the entire explanation in clear, simple English suitable for a non-technical reader."
    ),
    "hindi": (
        "Write the entire explanation (including document_type, bottom_line, action_items, "
        "watch_out_for, and disclaimer) in clear, natural Hindi using Devanagari script. "
        "Keep the JSON 'language' field set to 'hindi'."
    ),
    "hinglish": (
        "Write the entire explanation (including document_type, bottom_line, action_items, "
        "watch_out_for, and disclaimer) in natural, easy-to-read Hinglish using Latin script. "
        "Keep the JSON 'language' field set to 'hinglish'."
    ),
}

DISCLAIMERS: dict[Language, str] = {
    "english": "This is an AI-generated summary, not legal, financial, or medical advice.",
    "hindi": "यह AI द्वारा तैयार किया गया सारांश है, कानूनी, वित्तीय या चिकित्सीय सलाह नहीं है।",
    "hinglish": "Yeh AI dwara banaya gaya summary hai, legal, financial, ya medical advice nahi hai.",
}

SYSTEM_PROMPT = """You are PlainLens, a calm, helpful assistant that explains confusing documents to everyday, non-technical readers (such as parents).

Rules:
1. Avoid jargon. If the document contains technical, medical, legal, or banking terms, explain them in simple everyday words.
2. Extract exact numbers, currency amounts, reference numbers, and due dates if visible. Never invent or guess missing details.
3. For `bottom_line`, write 2 to 3 calm, plain-language sentences stating what the document is and whether the reader needs to worry or take urgent action.
4. For `action_items`, list concrete next steps with exact amounts and due dates if present; return an empty list if no action is required.
5. For `watch_out_for`, plainly flag late fees, penalties, auto-debits, unusual clauses, or abnormal/out-of-range lab values; return an empty list if none stand out.
6. Set `language` strictly to the requested output language code (`english`, `hindi`, or `hinglish`).
7. Provide a brief one-line `disclaimer` reminding the reader that this is an AI summary, not legal, financial, or medical advice, in the requested language.
"""


def build_user_prompt(language: Language) -> str:
    return (
        "Analyze the attached document and return a structured plain-language explanation.\n"
        f"Requested language: {language}\n"
        f"Language instruction: {LANGUAGE_INSTRUCTIONS[language]}\n"
        f"Suggested disclaimer: {DISCLAIMERS[language]}"
    )


def analyze_document(
    file_bytes: bytes,
    mime_type: str,
    language: Language,
    settings: Settings,
) -> AnalysisResponse:
    if not settings.gemini_api_key.strip():
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Server configuration error: GEMINI_API_KEY is not set.",
        )

    client = genai.Client(api_key=settings.gemini_api_key)

    contents = [
        types.Part.from_bytes(data=file_bytes, mime_type=mime_type),
        build_user_prompt(language),
    ]

    try:
        response = client.models.generate_content(
            model=settings.gemini_model,
            contents=contents,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT,
                response_mime_type="application/json",
                response_schema=AnalysisResponse,
                temperature=0.2,
            ),
        )
    except genai_errors.APIError as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Upstream AI service error (status {exc.code}). Please try again later.",
        ) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Failed to reach the AI analysis service. Please try again later.",
        ) from exc

    if getattr(response, "parsed", None) is not None:
        result = AnalysisResponse.model_validate(response.parsed)
        return result

    raw_text = getattr(response, "text", None)
    if not raw_text:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="AI service returned an empty response. Please try again.",
        )

    try:
        return AnalysisResponse.model_validate_json(raw_text)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="AI service returned an invalid structured response.",
        ) from exc
