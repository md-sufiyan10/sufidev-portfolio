import { Resend } from "resend";

const MAX_BODY_BYTES = 16 * 1024;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;
const allowedSubjects = new Set([
  "New Project",
  "Website & Dashboard",
  "Maintenance & Support",
  "Collaboration",
  "Other",
]);

function jsonResponse(body, status) {
  return Response.json(body, { status });
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function isValidEmail(value) {
  return value.length <= MAX_EMAIL_LENGTH && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return jsonResponse({ success: false, message: "This request could not be accepted." }, 403);
      }
    } catch {
      return jsonResponse({ success: false, message: "This request could not be accepted." }, 403);
    }
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse({ success: false, message: "Please submit the form using the provided form." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ success: false, message: "Your message is too large. Please shorten it and try again." }, 413);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ success: false, message: "The form submission was incomplete. Please review it and try again." }, 400);
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return jsonResponse({ success: false, message: "Please provide valid contact form details." }, 400);
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const subject = typeof payload.subject === "string" ? payload.subject.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (!name || name.length > MAX_NAME_LENGTH) {
    return jsonResponse({ success: false, message: "Enter your name (up to 100 characters)." }, 400);
  }
  if (!isValidEmail(email)) {
    return jsonResponse({ success: false, message: "Enter a valid email address." }, 400);
  }
  if (!allowedSubjects.has(subject)) {
    return jsonResponse({ success: false, message: "Select a valid subject." }, 400);
  }
  if (message.length < 10 || message.length > MAX_MESSAGE_LENGTH) {
    return jsonResponse({ success: false, message: "Your message must be between 10 and 5000 characters." }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to || /[\r\n]/.test(from) || /[\r\n]/.test(to)) {
    return jsonResponse({ success: false, message: "Contact email is temporarily unavailable. Please use one of the contact links." }, 503);
  }

  const submittedAt = new Date();
  const dateLabel = submittedAt.toLocaleString("en-IN", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);
  const emailSubject = `New Contact Form Message: ${subject}`;
  const text = [
    "New message from the SufiDev contact form",
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    `Submitted: ${dateLabel} (IST)`,
    "",
    "Message:",
    message,
  ].join("\n");
  const html = `
    <div style="font-family:Arial,sans-serif;color:#10213b;line-height:1.6;max-width:640px;margin:0 auto">
      <h1 style="font-size:22px;margin-bottom:20px">New SufiDev contact message</h1>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Subject:</strong> ${safeSubject}</p>
      <p><strong>Submitted:</strong> ${escapeHtml(dateLabel)} (IST)</p>
      <h2 style="font-size:17px;margin-bottom:8px">Message</h2>
      <div style="white-space:pre-wrap;border-left:3px solid #f58220;padding:10px 14px;background:#f7f9fc">${safeMessage}</div>
    </div>
  `;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: emailSubject,
      text,
      html,
    });

    if (error) {
      return jsonResponse({ success: false, message: "Your message could not be sent right now. Please try again or use one of the contact links." }, 502);
    }

    return jsonResponse({ success: true, message: "Your message was sent successfully. I’ll get back to you as soon as possible." }, 200);
  } catch {
    return jsonResponse({ success: false, message: "Your message could not be sent right now. Please try again or use one of the contact links." }, 502);
  }
}
