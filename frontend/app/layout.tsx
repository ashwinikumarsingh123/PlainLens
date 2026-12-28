import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PlainLens — Simple Document Explanations",
  description:
    "Snap a photo of any confusing paper. Get a simple answer in English, Hindi, or Hinglish.",
};

export const viewport: Viewport = {
  themeColor: "#1d6f5f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="min-h-screen bg-[#faf8f5] text-[#1f2421] antialiased">
        {children}
      </body>
    </html>
  );
}
