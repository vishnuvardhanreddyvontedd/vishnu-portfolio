import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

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

    const subject = `New Portfolio Message from ${name}`;
    const textBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    // Option 1: Resend API (recommended on Vercel)
    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>",
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject,
          text: textBody,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({ ok: true, provider: "resend" });
      }
      console.error("Resend delivery failed:", resendRes.status, await resendRes.text());
    }

    // Option 2: Gmail SMTP via Nodemailer + Google App Password
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.trim();
    if (gmailAppPassword) {
      const gmailUser = process.env.GMAIL_USER?.trim() || RECIPIENT_EMAIL;
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: gmailUser,
          pass: gmailAppPassword.replace(/\s+/g, ""),
        },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact Form" <${gmailUser}>`,
        to: RECIPIENT_EMAIL,
        replyTo: email,
        subject,
        text: textBody,
      });

      return NextResponse.json({ ok: true, provider: "gmail" });
    }

    // Option 3: Web3Forms API
    const web3FormsKey =
      process.env.WEB3FORMS_ACCESS_KEY?.trim() || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (web3FormsKey) {
      const web3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name,
          email,
          message,
          subject,
          from_name: "Portfolio Contact Form",
          replyto: email,
        }),
      });

      if (web3Res.ok) {
        const data = (await web3Res.json()) as { success?: boolean };
        if (data.success) {
          return NextResponse.json({ ok: true, provider: "web3forms" });
        }
      }

      // Web3Forms Free blocks server-side calls behind Cloudflare (403); hand off to browser fetch
      return NextResponse.json({
        ok: true,
        useWeb3FormsClient: true,
        accessKey: web3FormsKey,
      });
    }

    return NextResponse.json(
      {
        ok: false,
        fallbackMailto: true,
        error: "Direct email relay is not configured yet. Use your email app below to send this directly.",
      },
      { status: 503 },
    );
  } catch (error) {
    console.error("Contact route error:", error);
    return NextResponse.json(
      {
        ok: false,
        fallbackMailto: true,
        error: "Unable to deliver automatically right now. You can still send via your email app below.",
      },
      { status: 500 },
    );
  }
}
