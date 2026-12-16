import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Raqam, bo‘shliq, qavs va chiziqcha; jami 7–15 ta raqam. */
const PHONE_RE = /^\+?(?:[\s()-]*\d){7,15}[\s()-]*$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Noto‘g‘ri so‘rov" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const email = String(body.email ?? "").trim();
  const subject = String(body.subject ?? "").trim();
  const message = String(body.message ?? "").trim();
  const website = String(body.website ?? "");

  if (website) return NextResponse.json({ ok: true });

  if (name.length < 2 || name.length > 100)
    return NextResponse.json({ error: "Ismni to‘g‘ri kiriting", code: "name" }, { status: 400 });
  if (phone.length > 30 || !PHONE_RE.test(phone))
    return NextResponse.json({ error: "Telefon raqami noto‘g‘ri", code: "phone" }, { status: 400 });
  if (!EMAIL_RE.test(email) || email.length > 200)
    return NextResponse.json({ error: "Email noto‘g‘ri", code: "email" }, { status: 400 });
  if (!subject || subject.length > 200)
    return NextResponse.json({ error: "Mavzuni kiriting", code: "subject" }, { status: 400 });
  if (message.length < 10 || message.length > 5000)
    return NextResponse.json(
      { error: "Xabar 10 dan 5000 belgigacha bo‘lishi kerak", code: "message" },
      { status: 400 }
    );

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO || user;

  if (!user || !pass || !to) {
    return NextResponse.json({ error: "Server sozlanmagan" }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: `"Insolvency Journal sayti" <${user}>`,
      to,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `Sayt arizasi: ${subject}`,
      text: `Ism: ${name}\nTelefon: ${phone}\nEmail: ${email}\nMavzu: ${subject}\n\n${message}`,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Mail error:", e);
    return NextResponse.json({ error: "Yuborib bo‘lmadi" }, { status: 500 });
  }
}