import { NextResponse } from "next/server";

interface ConsultationPayload {
  locale?: string;
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  clientType?: string;
  service?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ConsultationPayload;
    const isId = body.locale === "id";

    if (!body.name || body.name.trim().length < 2) {
      return NextResponse.json(
        {
          ok: false,
          error: isId
            ? "Mohon masukkan nama lengkap Anda."
            : "Please enter your full name.",
        },
        { status: 400 }
      );
    }

    if (!body.email || !EMAIL_RE.test(body.email.trim())) {
      return NextResponse.json(
        {
          ok: false,
          error: isId
            ? "Mohon masukkan alamat email yang valid."
            : "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    if (!body.message || body.message.trim().length < 10) {
      return NextResponse.json(
        {
          ok: false,
          error: isId
            ? "Mohon jelaskan singkat kebutuhan HKI Anda (minimal 10 karakter)."
            : "Please briefly describe your IP matter (at least 10 characters).",
        },
        { status: 400 }
      );
    }

    const referenceId = `AWP-${Date.now().toString(36).toUpperCase()}`;

    // Structured server-side audit log (ready to connect SMTP / Resend / CRM webhook)
    console.info("[AWP Consultation Inquiry]", {
      referenceId,
      receivedAt: new Date().toISOString(),
      locale: body.locale ?? "en",
      clientType: body.clientType ?? "unspecified",
      service: body.service ?? "general",
      company: body.company ?? "",
      name: body.name.trim(),
      email: body.email.trim(),
    });

    return NextResponse.json({
      ok: true,
      referenceId,
      responseSlaHours: 24,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
