import { NextResponse } from "next/server";
import { Resend } from "resend";

// Sends contact-form messages to Bilal's inbox.
// Resend only sends from verified domains, so this uses Resend's own sender
// and sets reply-to to the visitor, so hitting "Reply" answers them directly.
export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "").trim().slice(0, 150);
  const message = String(body.message || "").trim().slice(0, 5000);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || !message) {
    return NextResponse.json({ error: "Please fill in your email, a subject and a message." }, { status: 400 });
  }
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: "Email is not configured" }, { status: 500 });
  }
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    // resend@1 returns the API's error body instead of throwing, so check for an id.
    const result = await resend.emails.send({
      from: "Portfolio contact form <onboarding@resend.dev>",
      to: ["bilalxkhanjee@gmail.com"],
      reply_to: email,
      subject: `Portfolio enquiry: ${subject}`,
      text: `New message from your portfolio contact form\n\nFrom: ${email}\nSubject: ${subject}\n\n${message}`,
    });
    const id = result?.id || result?.data?.id;
    if (!id) {
      const msg = result?.message || result?.error?.message || "Send failed";
      return NextResponse.json({ error: msg }, { status: 502 });
    }
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
