import nodemailer from "nodemailer";

type InquiryKind = "contact" | "booking";

type Inquiry = {
  kind: InquiryKind;
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  message: string;
  date?: string;
  time?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function buildEmail(inquiry: Inquiry): string {
  const rows = [
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Company", inquiry.company || "Not provided"],
    ["Phone", inquiry.phone || "Not provided"],
    ...(inquiry.service ? [["Area of interest", inquiry.service]] : []),
    ...(inquiry.date ? [["Preferred date", inquiry.date]] : []),
    ...(inquiry.time ? [["Preferred time (Sri Lanka time)", inquiry.time]] : []),
  ];

  const detailRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:12px 16px;color:#62757b;border-bottom:1px solid #e8eef0">${label}</td><td style="padding:12px 16px;color:#18343d;font-weight:600;border-bottom:1px solid #e8eef0">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  return `<div style="background:#f4f8f8;padding:32px 16px;font-family:Arial,sans-serif;color:#18343d">
  <div style="max-width:640px;margin:auto;background:#fff;border:1px solid #e5ecee;border-radius:12px;overflow:hidden">
    <div style="background:#0a7086;padding:24px 32px;color:#fff">
      <p style="margin:0 0 6px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#b9e8ed">Syneris Solutions</p>
      <h1 style="margin:0;font-size:22px">${inquiry.kind === "booking" ? "New consultation request" : "New website enquiry"}</h1>
    </div>
    <div style="padding:28px 32px">
      <p style="margin:0 0 18px;color:#536970;line-height:1.6">A visitor submitted a ${inquiry.kind === "booking" ? "consultation request" : "contact enquiry"} through the Syneris Solutions website.</p>
      <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px">${detailRows}</table>
      <h2 style="margin:28px 0 8px;font-size:15px">Message</h2>
      <p style="margin:0;background:#f4f8f8;border-radius:8px;padding:16px;line-height:1.7;white-space:pre-wrap">${escapeHtml(inquiry.message)}</p>
      <p style="margin:28px 0 0;color:#75868b;font-size:12px">Reply directly to this email to contact ${escapeHtml(inquiry.name)}.</p>
    </div>
  </div>
</div>`;
}

function isValidBookingDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const parsed = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
    return false;
  }

  const todayInSriLanka = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Colombo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  return value > todayInSriLanka;
}

export async function POST(request: Request) {
  let requestBody: string;
  try {
    requestBody = await request.text();
  } catch {
    return Response.json({ message: "Your form could not be read. Please try again." }, { status: 400 });
  }

  if (requestBody.length > 12_000) {
    return Response.json({ message: "Your message is too long to submit." }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(requestBody);
  } catch {
    return Response.json({ message: "Please submit a valid form." }, { status: 400 });
  }

  if (!isRecord(payload)) {
    return Response.json({ message: "Please submit a valid form." }, { status: 400 });
  }

  if (text(payload.website)) {
    return Response.json({ message: "This submission could not be accepted." }, { status: 400 });
  }

  const kind = payload.kind;
  if (kind !== "contact" && kind !== "booking") {
    return Response.json({ message: "Please submit a valid enquiry type." }, { status: 400 });
  }

  const inquiry: Inquiry = {
    kind,
    name: text(payload.name),
    email: text(payload.email),
    company: text(payload.company),
    phone: text(payload.phone),
    service: text(payload.service),
    message: text(payload.message),
    ...(kind === "booking"
      ? { date: text(payload.date), time: text(payload.time) }
      : {}),
  };

  if (
    inquiry.name.length < 2 ||
    inquiry.name.length > 100 ||
    inquiry.company.length > 120 ||
    inquiry.phone.length > 32 ||
    inquiry.service.length > 100 ||
    inquiry.message.length < 10 ||
    inquiry.message.length > 3000 ||
    inquiry.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)
  ) {
    return Response.json(
      { message: "Please check your details and make sure your message has at least 10 characters." },
      { status: 400 },
    );
  }

  if (
    kind === "booking" &&
    (!inquiry.date ||
      !isValidBookingDate(inquiry.date) ||
      !inquiry.time ||
      !/^(09:(00|30)|1[0-5]:(00|30)|16:00)$/.test(inquiry.time))
  ) {
    return Response.json(
      { message: "Please choose a valid future date and an available time." },
      { status: 400 },
    );
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PSWD;
  const receiver = process.env.CONTACT_EMAIL || user;

  if (
    !host ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65_535 ||
    !user ||
    !password ||
    !receiver
  ) {
    console.error("Email service is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PSWD, and CONTACT_EMAIL.");
    return Response.json(
      { message: "Our email service is temporarily unavailable. Please contact us by phone or email." },
      { status: 503 },
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass: password },
    });

    await transporter.sendMail({
      from: `"Syneris Solutions Website" <${user}>`,
      to: receiver,
      replyTo: inquiry.email,
      subject:
        inquiry.kind === "booking"
          ? "New website consultation request"
          : "New website enquiry",
      text: [
        `New ${inquiry.kind} enquiry from ${inquiry.name}`,
        `Email: ${inquiry.email}`,
        `Company: ${inquiry.company || "Not provided"}`,
        `Phone: ${inquiry.phone || "Not provided"}`,
        ...(inquiry.service ? [`Area of interest: ${inquiry.service}`] : []),
        ...(inquiry.date ? [`Preferred date: ${inquiry.date}`] : []),
        ...(inquiry.time ? [`Preferred time (Sri Lanka time): ${inquiry.time}`] : []),
        "",
        "Message:",
        inquiry.message,
      ].join("\n"),
      html: buildEmail(inquiry),
    });

    return Response.json({ message: "Your enquiry has been sent." });
  } catch (error) {
    console.error("Failed to send website enquiry email:", error);
    return Response.json(
      { message: "We couldn’t send your enquiry right now. Please try again shortly." },
      { status: 502 },
    );
  }
}
