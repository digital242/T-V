import nodemailer from "nodemailer";
import type { StoredFile } from "./storage";

export const RFQ_TO = process.env.RFQ_TO || "info@thermodraintanksandvessels.com";

export function mailConfigured() {
  return Boolean(process.env.SMTP_HOST);
}

/** Staging/testing only: accept submissions and log them instead of emailing. */
export function logOnly() {
  return process.env.MAIL_LOG_ONLY === "true";
}

/**
 * Sender address. Gmail only sends "from" the account that logs in, so by default
 * use SMTP_USER (e.g. info@thermodraintanksandvessels.com) with the company name in front.
 */
function fromAddress() {
  if (process.env.MAIL_FROM) return process.env.MAIL_FROM;
  if (process.env.SMTP_USER) return `"THERMODRAIN Tanks & Vessels" <${process.env.SMTP_USER}>`;
  return RFQ_TO;
}

function transport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function rowsToHtml(rows: [string, string][]) {
  return `<table cellpadding="6" style="border-collapse:collapse;font:14px/1.5 Arial,sans-serif;color:#1C2333">${rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><th align="left" valign="top" style="border-bottom:1px solid #D9DDE5;color:#2E4176;white-space:nowrap">${esc(k)}</th><td style="border-bottom:1px solid #D9DDE5">${esc(v).replace(/\n/g, "<br>")}</td></tr>`
    )
    .join("")}</table>`;
}

export async function sendNotification(opts: { subject: string; rows: [string, string][]; replyTo: string; files?: StoredFile[] }) {
  const files = opts.files ?? [];
  const links = files.filter((f) => f.url);
  const html =
    rowsToHtml(opts.rows) +
    (links.length ? `<p style="font:14px Arial,sans-serif">Attachments:<br>${links.map((f) => `<a href="${esc(f.url!)}">${esc(f.name)}</a>`).join("<br>")}</p>` : "");
  const text = opts.rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n") + (links.length ? `\n\nAttachments:\n${links.map((f) => `${f.name}: ${f.url}`).join("\n")}` : "");

  if (!mailConfigured()) {
    // Development fallback: log instead of sending.
    console.info(`[mail:dev] To ${RFQ_TO} — ${opts.subject}\n${text}\n(${files.length} file(s))`);
    return;
  }
  await transport().sendMail({
    from: fromAddress(),
    to: RFQ_TO,
    replyTo: opts.replyTo,
    subject: opts.subject,
    text,
    html,
    attachments: files.filter((f) => f.content).map((f) => ({ filename: f.name, content: f.content!, contentType: f.type || undefined })),
  });
}

export async function sendAutoReply(to: string, name: string, kind: "rfq" | "contact") {
  const body =
    kind === "rfq"
      ? `Dear ${name},\n\nThank you for your request for quotation. Our engineering team has received your enquiry and will respond with a design and quotation.\n\nTHERMODRAIN® Tanks & Vessels\nA division of Thermoset Poly Products (I) Pvt. Ltd.\n+91 70216 50820 · info@thermodraintanksandvessels.com`
      : `Dear ${name},\n\nThank you for contacting THERMODRAIN® Tanks & Vessels. We have received your message and will get back to you.\n\nTHERMODRAIN® Tanks & Vessels\nA division of Thermoset Poly Products (I) Pvt. Ltd.\n+91 70216 50820 · info@thermodraintanksandvessels.com`;
  if (!mailConfigured()) {
    console.info(`[mail:dev] Auto-reply to ${to}`);
    return;
  }
  await transport().sendMail({
    from: fromAddress(),
    to,
    replyTo: RFQ_TO,
    subject: kind === "rfq" ? "We have received your request for quotation" : "We have received your message",
    text: body,
  });
}
