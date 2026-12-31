import { NextRequest, NextResponse } from "next/server";

const RECIPIENT_EMAIL = "vishnuvonteddu@gmail.com";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      name?: unknown;
      email?: unknown;
      message?: unknown;
    };

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !/\S+@\S+\.\S+/.test(email) || !message) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid name, email, and message." },
        { status: 400 },
      );
    }

    // Option 1: Send via Resend if configured on Vercel
    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL?.trim() || "Portfolio <onboarding@resend.dev>",
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject: `Portfolio Inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({ ok: true, provider: "resend" });
      }
    }

    // Option 2: Forward via FormSubmit Ajax endpoint using site origin
    const origin =
      request.headers.get("origin") ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://vishnuvardhan-reddy-portfolio.vercel.app";

    const formRes = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: origin,
        Referer: `${origin}/contact`,
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `Portfolio Contact from ${name}`,
        _replyto: email,
        _template: "table",
        _captcha: "false",
      }),
    });

    if (formRes.ok) {
      const data = (await formRes.json()) as { success?: string | boolean };
      if (data.success === true || data.success === "true") {
        return NextResponse.json({ ok: true, provider: "formsubmit" });
      }
    }

    return NextResponse.json({ ok: true, useClientFallback: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to deliver message right now." },
      { status: 500 },
    );
  }
}
