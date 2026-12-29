import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

import { CONTACT, LOAN_PRODUCTS } from "@/data/site-content";
import { validateFullName, validateIndianMobile, validateOptionalEmail } from "@/lib/validation";

interface EnquiryPayload {
  fullName?: string;
  phone?: string;
  email?: string;
  city?: string;
  productId?: string;
  amount?: string;
  message?: string;
  website?: string; // honeypot
  recaptchaToken?: string | null;
}

interface RecaptchaVerifyResponse {
  success?: boolean;
  score?: number;
  action?: string;
  "error-codes"?: string[];
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let payload: EnquiryPayload;
  try {
    payload = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Silently accept bots filling the hidden honeypot field
  if (payload.website && payload.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const fullName = (payload.fullName ?? "").trim();
  const phone = (payload.phone ?? "").trim();
  const email = (payload.email ?? "").trim();
  const city = (payload.city ?? "").trim() || "Not specified";
  const productId = (payload.productId ?? "").trim();
  const amount = (payload.amount ?? "").trim() || "To be discussed";
  const message = (payload.message ?? "").trim();

  const nameError = validateFullName(fullName);
  if (nameError) {
    return NextResponse.json({ error: nameError }, { status: 400 });
  }

  const phoneError = validateIndianMobile(phone);
  if (phoneError) {
    return NextResponse.json({ error: phoneError }, { status: 400 });
  }

  const emailError = validateOptionalEmail(email);
  if (emailError) {
    return NextResponse.json({ error: emailError }, { status: 400 });
  }

  const productLabel =
    LOAN_PRODUCTS.find((item) => item.id === productId)?.label ?? "General Loan Advisory";

  // Verify Google reCAPTCHA v3 when secret key is configured
  const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY?.trim();
  if (recaptchaSecret) {
    const token = (payload.recaptchaToken ?? "").trim();
    if (!token) {
      return NextResponse.json(
        { error: "Security verification failed. Please refresh and try again." },
        { status: 403 },
      );
    }

    const minScore = Number(process.env.RECAPTCHA_MIN_SCORE ?? "0.5");
    try {
      const verifyBody = new URLSearchParams({
        secret: recaptchaSecret,
        response: token,
      });
      const verifyRes = await fetch("https://www.google.com/recaptcha/api/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: verifyBody.toString(),
      });
      const verifyData = (await verifyRes.json()) as RecaptchaVerifyResponse;
      const scoreOk = typeof verifyData.score === "number" ? verifyData.score >= minScore : true;
      const actionOk = !verifyData.action || verifyData.action === "enquiry_submit";

      if (!verifyData.success || !scoreOk || !actionOk) {
        return NextResponse.json(
          { error: "Spam verification failed. Please try again or call us directly." },
          { status: 403 },
        );
      }
    } catch (error) {
      console.error("[reCAPTCHA] Verification error:", error);
      return NextResponse.json(
        { error: "Unable to complete security verification. Please try again." },
        { status: 502 },
      );
    }
  }

  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT ?? "587");
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const from = process.env.SMTP_FROM?.trim() || user || CONTACT.email;
  const to = process.env.ENQUIRY_TO_EMAIL?.trim() || CONTACT.email;

  if (!host || !user || !pass) {
    return NextResponse.json(
      {
        error:
          "SMTP is not configured on this server yet. Please set SMTP_HOST, SMTP_USER, and SMTP_PASS in web/.env.local.",
        code: "SMTP_NOT_CONFIGURED",
      },
      { status: 503 },
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const subject = `New Loan Enquiry: ${productLabel} — ${fullName}`;
  const textBody = [
    "New Loan Enquiry — CLICK4LOANS",
    "----------------------------------------",
    `Name: ${fullName}`,
    `Phone: ${phone}`,
    `Email: ${email || "Not provided"}`,
    `City: ${city}`,
    `Loan / Solution: ${productLabel}`,
    `Approximate Amount: ${amount}`,
    message ? `Notes: ${message}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const htmlBody = `
    <div style="font-family: Inter, Arial, sans-serif; color: #141416; max-width: 600px; margin: 0 auto; border: 1px solid #e4e4e7; border-radius: 12px; overflow: hidden;">
      <div style="background: linear-gradient(90deg, #ff0000 0%, #ff3300 52%, #ff6600 100%); padding: 18px 24px; color: #ffffff;">
        <h1 style="margin: 0; font-size: 18px; font-weight: 700;">New Loan Enquiry — CLICK4LOANS</h1>
        <p style="margin: 4px 0 0; font-size: 13px; opacity: 0.92;">${escapeHtml(productLabel)}</p>
      </div>
      <div style="padding: 22px 24px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #71717a; width: 160px;">Full Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #71717a; border-top: 1px solid #f1f1f4;">Mobile Number</td><td style="padding: 8px 0; font-weight: 600; border-top: 1px solid #f1f1f4;">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 8px 0; color: #71717a; border-top: 1px solid #f1f1f4;">Email Address</td><td style="padding: 8px 0; border-top: 1px solid #f1f1f4;">${escapeHtml(email || "Not provided")}</td></tr>
          <tr><td style="padding: 8px 0; color: #71717a; border-top: 1px solid #f1f1f4;">City / Location</td><td style="padding: 8px 0; border-top: 1px solid #f1f1f4;">${escapeHtml(city)}</td></tr>
          <tr><td style="padding: 8px 0; color: #71717a; border-top: 1px solid #f1f1f4;">Requirement</td><td style="padding: 8px 0; font-weight: 600; border-top: 1px solid #f1f1f4;">${escapeHtml(productLabel)}</td></tr>
          <tr><td style="padding: 8px 0; color: #71717a; border-top: 1px solid #f1f1f4;">Approximate Amount</td><td style="padding: 8px 0; font-weight: 600; border-top: 1px solid #f1f1f4;">${escapeHtml(amount)}</td></tr>
          ${
            message
              ? `<tr><td style="padding: 8px 0; color: #71717a; border-top: 1px solid #f1f1f4; vertical-align: top;">Notes</td><td style="padding: 8px 0; border-top: 1px solid #f1f1f4; white-space: pre-wrap;">${escapeHtml(message)}</td></tr>`
              : ""
          }
        </table>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `CLICK4LOANS Website <${from}>`,
      to,
      replyTo: email || undefined,
      subject,
      text: textBody,
      html: htmlBody,
    });

    // Send branded confirmation email to the customer when they provide an email address
    if (email) {
      const ackSubject = `We received your ${productLabel} enquiry — CLICK4LOANS`;
      const ackText = [
        `Hello ${fullName},`,
        "",
        `Thank you for contacting CLICK4LOANS – Your Loan Strategist.`,
        `We have received your ${productLabel} enquiry and our advisory desk will reach out to you shortly.`,
        "",
        "Your Enquiry Summary:",
        `Requirement: ${productLabel}`,
        `Approximate Amount: ${amount}`,
        `Mobile Number: ${phone}`,
        `City: ${city}`,
        "",
        `Need urgent assistance? Call us at ${CONTACT.phoneDisplay} or reply to ${CONTACT.email}.`,
        "",
        "Warm regards,",
        "CLICK4LOANS – Your Loan Strategist",
        "Anna Nagar, Chennai – 600 040",
        "www.click4loans.in",
        "",
        "T & C: All loans are at the discretion of the respective lenders.",
      ].join("\n");

      const ackHtml = `
        <div style="font-family: Inter, Arial, sans-serif; color: #141416; max-width: 600px; margin: 0 auto; border: 1px solid #e4e4e7; border-radius: 12px; overflow: hidden;">
          <div style="background: linear-gradient(90deg, #ff0000 0%, #ff3300 52%, #ff6600 100%); padding: 20px 24px; color: #ffffff;">
            <h1 style="margin: 0; font-size: 18px; font-weight: 700;">Thank you, ${escapeHtml(fullName)}!</h1>
            <p style="margin: 4px 0 0; font-size: 13px; opacity: 0.92;">We received your ${escapeHtml(productLabel)} enquiry.</p>
          </div>
          <div style="padding: 22px 24px; background: #ffffff; font-size: 14px; line-height: 1.6;">
            <p style="margin: 0 0 16px;">
              Thank you for reaching out to <strong>CLICK4LOANS – Your Loan Strategist</strong>. Our advisory desk is reviewing your request and will contact you shortly.
            </p>
            <table style="width: 100%; border-collapse: collapse; font-size: 13.5px; background: #fafafa; border: 1px solid #ececef; border-radius: 8px; overflow: hidden;">
              <tr><td style="padding: 10px 14px; color: #71717a; width: 165px;">Requirement</td><td style="padding: 10px 14px; font-weight: 600;">${escapeHtml(productLabel)}</td></tr>
              <tr><td style="padding: 10px 14px; color: #71717a; border-top: 1px solid #ececef;">Approximate Amount</td><td style="padding: 10px 14px; font-weight: 600; border-top: 1px solid #ececef;">${escapeHtml(amount)}</td></tr>
              <tr><td style="padding: 10px 14px; color: #71717a; border-top: 1px solid #ececef;">Mobile Number</td><td style="padding: 10px 14px; font-weight: 600; border-top: 1px solid #ececef;">${escapeHtml(phone)}</td></tr>
              <tr><td style="padding: 10px 14px; color: #71717a; border-top: 1px solid #ececef;">City / Location</td><td style="padding: 10px 14px; border-top: 1px solid #ececef;">${escapeHtml(city)}</td></tr>
            </table>
            <p style="margin: 18px 0 0; font-size: 13.5px;">
              Need to speak with us right away? Call <a href="${CONTACT.phoneHref}" style="color: #141416; font-weight: 700; text-decoration: none;">${escapeHtml(CONTACT.phoneDisplay)}</a> or reply to <a href="${CONTACT.emailHref}" style="color: #e00000; font-weight: 600; text-decoration: none;">${escapeHtml(CONTACT.email)}</a>.
            </p>
            <p style="margin: 18px 0 0; padding-top: 14px; border-top: 1px solid #ececef; font-size: 12px; color: #71717a; line-height: 1.5;">
              <strong style="color: #141416;">CLICK4LOANS – Your Loan Strategist</strong><br />
              Anna Nagar, Chennai – 600 040 · <a href="https://www.click4loans.in" style="color: #71717a;">www.click4loans.in</a><br />
              T &amp; C: All loans are at the discretion of the respective lenders.
            </p>
          </div>
        </div>
      `;

      try {
        await transporter.sendMail({
          from: `CLICK4LOANS <${from}>`,
          to: email,
          replyTo: CONTACT.email,
          subject: ackSubject,
          text: ackText,
          html: ackHtml,
        });
      } catch (ackError) {
        console.error("[SMTP] Failed to send customer confirmation email:", ackError);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[SMTP] Failed to send enquiry email:", error);
    return NextResponse.json(
      { error: "Unable to send your enquiry right now. Please try again or call us directly." },
      { status: 500 },
    );
  }
}
