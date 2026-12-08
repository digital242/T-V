import { logError } from "@/lib/log";
import { NextResponse } from "next/server";
import { logOnly, mailConfigured, sendAutoReply, sendNotification } from "@/lib/mail";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { EMAIL_RE } from "@/lib/rfq-schema";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!rateLimit(`contact:${clientIp(req)}`, 5)) {
    return NextResponse.json({ ok: false, message: "Too many requests. Please wait a few minutes." }, { status: 429 });
  }
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ ok: false, message: "The form could not be read." }, { status: 400 });
  if (String(form.get("website") || "").trim()) return NextResponse.json({ ok: true });

  const get = (k: string) => String(form.get(k) ?? "").slice(0, 4000).trim();
  const errors: Record<string, string> = {};
  if (!get("name")) errors.name = "Enter your name.";
  if (!get("email")) errors.email = "Enter your email address.";
  else if (!EMAIL_RE.test(get("email"))) errors.email = "Enter an email address in the format name@company.com.";
  if (!get("message")) errors.message = "Enter a message.";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  if (process.env.NODE_ENV === "production" && !mailConfigured() && !logOnly()) {
    return NextResponse.json({ ok: false, message: "Our contact form is temporarily unavailable. Please email info@thermodraintanksandvessels.com." }, { status: 503 });
  }
  try {
    await sendNotification({
      subject: `Website enquiry · ${get("name")}${get("company") ? ` (${get("company")})` : ""}`,
      replyTo: get("email"),
      rows: [
        ["Name", get("name")],
        ["Company", get("company")],
        ["Email", get("email")],
        ["Phone", get("phone")],
        ["Message", get("message")],
      ],
    });
    await sendAutoReply(get("email"), get("name"), "contact").catch((e) => logError("[contact] auto-reply failed", e));
  } catch (e) {
    logError("[contact] delivery failed", e);
    return NextResponse.json({ ok: false, message: "We could not send your message. Please email info@thermodraintanksandvessels.com." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
