import { logError } from "@/lib/log";
import { NextResponse } from "next/server";
import { products } from "@/data/products";
import { logOnly, mailConfigured, sendAutoReply, sendNotification } from "@/lib/mail";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { validateRfq } from "@/lib/rfq-schema";
import { storeFiles } from "@/lib/storage";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!rateLimit(`rfq:${clientIp(req)}`, 5)) {
    return NextResponse.json({ ok: false, message: "Too many requests. Please wait a few minutes, or email info@thermodraintanksandvessels.com." }, { status: 429 });
  }
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, message: "The form could not be read. Please try again." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (String(form.get("website") || "").trim()) return NextResponse.json({ ok: true });

  const get = (k: string) => String(form.get(k) ?? "").slice(0, 4000);
  const files = form.getAll("files").filter((f): f is File => typeof f === "object" && "arrayBuffer" in f && f.size > 0);
  const errors = validateRfq(get, files, form.get("consent") === "yes");
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  if (process.env.NODE_ENV === "production" && !mailConfigured() && !logOnly()) {
    console.error("[rfq] SMTP is not configured; enquiry not delivered");
    return NextResponse.json({ ok: false, message: "Our enquiry form is temporarily unavailable. Please email info@thermodraintanksandvessels.com." }, { status: 503 });
  }

  const productName = products.find((p) => p.slug === get("product"))?.name ?? (get("product") === "other" ? "Other" : get("product"));
  try {
    const stored = await storeFiles(files, `rfq/${new Date().toISOString().slice(0, 10)}`);
    await sendNotification({
      subject: `RFQ: ${productName} · ${get("company")} (${get("country")})`,
      replyTo: get("email"),
      files: stored,
      rows: [
        ["Name", get("name")],
        ["Company", get("company")],
        ["Designation", get("designation")],
        ["Email", get("email")],
        ["Phone", get("phone")],
        ["Country", get("country")],
        ["Product type", productName],
        ["Medium / chemical", get("medium")],
        ["Concentration (%)", get("concentration")],
        ["Operating temperature (°C)", get("temperature")],
        ["Operating pressure", get("pressure")],
        ["Capacity / size", get("capacity")],
        ["Quantity", get("quantity")],
        ["Preferred MOC", get("moc")],
        ["Required by", get("requiredBy")],
        ["Message", get("message")],
        ["Attachments", stored.map((f) => `${f.name} (${(f.size / 1048576).toFixed(2)} MB)`).join(", ")],
      ],
    });
    await sendAutoReply(get("email"), get("name"), "rfq").catch((e) => logError("[rfq] auto-reply failed", e));
  } catch (e) {
    logError("[rfq] delivery failed", e);
    return NextResponse.json({ ok: false, message: "We could not send your request. Please try again, or email info@thermodraintanksandvessels.com." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
