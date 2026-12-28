from typing import Literal

from pydantic import BaseModel, Field

Language = Literal["english", "hindi", "hinglish"]


class HealthResponse(BaseModel):
    status: str = Field(..., examples=["ok"])
    model: str = Field(..., examples=["gemini-3.5-flash-lite"])


class AnalysisResponse(BaseModel):
    document_type: str = Field(
        ...,
        description="Short label for the document, e.g. 'Electricity Bill', 'Blood Test Report', or 'Bank Notice'.",
    )
    bottom_line: str = Field(
        ...,
        description="2-3 calm, plain-language sentences explaining what the document is and whether the user needs to worry.",
    )
    action_items: list[str] = Field(
        default_factory=list,
        description="Exact tasks, amounts, and due dates the user should act on. Empty list if none.",
    )
    watch_out_for: list[str] = Field(
        default_factory=list,
        description="Unusual clauses, late fees, penalties, or abnormal markers flagged plainly. Empty list if none.",
    )
    language: Language = Field(
        ...,
        description="The language used for the explanation: english, hindi, or hinglish.",
    )
    disclaimer: str = Field(
        ...,
        description="Brief one-line reminder that this is an AI summary, not legal, financial, or medical advice, localized to the requested language.",
    )
