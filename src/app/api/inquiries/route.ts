import { NextRequest, NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validators";
import { sendInquiryEmails, isEmailConfigured } from "@/lib/mail";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = inquirySchema.parse(body);

    // Honeypot — silently accept bots.
    if (parsed.website) return NextResponse.json({ success: true });

    if (!isEmailConfigured()) {
      return NextResponse.json(
        { success: false, error: "Email is not configured on the server. Please email us directly." },
        { status: 503 }
      );
    }

    const result = await sendInquiryEmails(parsed);
    if (!result.sent) {
      return NextResponse.json(
        { success: false, error: "We couldn't send your requirement right now. Please email us directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    if (err instanceof Error && err.name === "ZodError") {
      return NextResponse.json({ success: false, error: "Please check the form and try again." }, { status: 422 });
    }
    // Zod throws ZodError; handle generically as well.
    return NextResponse.json({ success: false, error: "Something went wrong. Please try again." }, { status: 400 });
  }
}
