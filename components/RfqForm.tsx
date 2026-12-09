"use client";

import { useEffect, useRef, useState } from "react";
import { products } from "@/data/products";
import { mocOptions } from "@/data/site";
import { track } from "@/lib/analytics";
import { ALLOWED_EXT, MAX_TOTAL_BYTES, validateRfq } from "@/lib/rfq-schema";
import { postForm, wait } from "@/lib/xhr";
import { SendSteps, SuccessTick } from "./FormFeedback";

type Errors = Record<string, string>;

export default function RfqForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const thanksRef = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [product, setProduct] = useState("");
  const [phase, setPhase] = useState(0);
  const [pct, setPct] = useState(0);
  const [errorPulse, setErrorPulse] = useState(0);

  // Pre-select the product from ?product=slug (set by product-page RFQ bands)
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("product");
    if (p && products.some((x) => x.slug === p)) setProduct(p);
  }, []);

  useEffect(() => {
    if (status === "done") thanksRef.current?.focus();
  }, [status]);

  const collect = () => {
    const fd = new FormData(formRef.current!);
    const get = (k: string) => String(fd.get(k) ?? "");
    return { fd, errs: validateRfq(get, files, fd.get("consent") === "yes") };
  };

  const revalidate = () => {
    if (!submitted) return;
    setErrors(collect().errs);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const { fd, errs } = collect();
    setErrors(errs);
    if (Object.keys(errs).length) {
      setErrorPulse((n) => n + 1); // change blindness: the summary nudges each time, even if it was already there
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    fd.delete("files");
    files.forEach((f) => fd.append("files", f, f.name));
    setStatus("sending");
    setServerMsg("");
    // Labor illusion: show each real step (check, upload with %, send) as it happens.
    setPhase(0);
    setPct(0);
    try {
      await wait(350);
      setPhase(1);
      const { ok, data } = await postForm("/enquiry/rfq", fd, (share) => {
        setPct(Math.round(share * 100));
        if (share >= 1) setPhase(2);
      });
      setPhase(2);
      if (ok && data.ok) {
        setPhase(3);
        await wait(350);
        track("rfq_submit", { product_type: String(fd.get("product")), moc: String(fd.get("moc") || "") });
        setStatus("done");
        window.scrollTo({ top: 0 });
      } else {
        if (data.errors) setErrors(data.errors);
        setServerMsg(data.message || "Please check the highlighted fields.");
        setStatus("error");
        setErrorPulse((n) => n + 1);
        requestAnimationFrame(() => summaryRef.current?.focus());
      }
    } catch {
      setServerMsg("We could not reach the server. Check your connection and try again, or email info@thermodraintanksandvessels.com.");
      setStatus("error");
      requestAnimationFrame(() => summaryRef.current?.focus());
    }
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const next = [...files];
    for (const f of Array.from(list)) if (!next.some((x) => x.name === f.name && x.size === f.size)) next.push(f);
    setFiles(next);
  };

  useEffect(() => {
    revalidate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files]);

  if (status === "done") {
    return (
      // Peak-end rule: the last thing a buyer sees is a clear, confident finish and what happens next.
      <div className="border-t-2 border-navy pt-8" role="status">
        <SuccessTick />
        <h2 ref={thanksRef} tabIndex={-1} className="mt-5 outline-none">
          Thank you, your request has been sent
        </h2>
        <p className="mt-4 measure">A confirmation has been sent to your email address.</p>
        <h3 className="mt-8 text-[16px]">What happens next</h3>
        <ol className="mt-3 max-w-[60ch] space-y-3 border-l-2 border-yellow pl-5 text-[15px]">
          <li>
            <span className="font-semibold text-navy">1.</span> Our engineering team reviews your process data and drawings.
          </li>
          <li>
            <span className="font-semibold text-navy">2.</span> We prepare a design and quotation for your application.
          </li>
          <li>
            <span className="font-semibold text-navy">3.</span> We send it to you by email, and call if anything needs clarifying.
          </li>
        </ol>
        <button
          type="button"
          className="text-link mt-6"
          onClick={() => {
            setStatus("idle");
            setFiles([]);
            setSubmitted(false);
            setErrors({});
          }}
        >
          Send another request
        </button>
      </div>
    );
  }

  const errKeys = Object.keys(errors);
  const total = files.reduce((n, f) => n + f.size, 0);

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      onChange={revalidate}
      aria-describedby="rfq-required-note"
      {...{ toolname: "request_quotation", tooldescription: "Request a quotation for corrosion-resistant process equipment from THERMODRAIN. Include product, media, temperature, pressure and attach drawings." }}
    >
      {(errKeys.length > 0 || (status === "error" && serverMsg)) && (
        <div key={errorPulse} ref={summaryRef} tabIndex={-1} role="alert" className="nudge mb-10 border-l-2 border-red bg-panel px-5 py-4 outline-none">
          <p className="font-semibold text-ink">{errKeys.length ? "There is a problem with your request" : serverMsg}</p>
          {errKeys.length > 0 && (
            <ul className="mt-2 space-y-1 text-[14px]">
              {errKeys.map((k) => (
                <li key={k}>
                  <a href={`#rfq-${k}`} className="prose-link">
                    {errors[k]}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <p id="rfq-required-note" className="caption mb-8">
        Fields marked * are required.
      </p>

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset>
        <legend className="mb-6 text-[18px] font-semibold text-navy">Your details</legend>
        <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
          <Field name="name" label="Name" required autoComplete="name" errors={errors} />
          <Field name="company" label="Company" required autoComplete="organization" errors={errors} />
          <Field name="designation" label="Designation" autoComplete="organization-title" errors={errors} />
          <Field name="email" label="Email" type="email" required autoComplete="email" errors={errors} />
          <Field name="phone" label="Phone (with country code)" type="tel" required autoComplete="tel" placeholder="+91" errors={errors} hint="For example +91 70216 50820" />
          <Field name="country" label="Country" required autoComplete="country-name" errors={errors} />
        </div>
      </fieldset>

      <fieldset className="mt-12 border-t border-rule pt-8">
        <legend className="mb-6 bg-white pr-3 text-[18px] font-semibold text-navy">Process data</legend>
        <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="rfq-product" className="field-label">
              Product type <span aria-hidden="true">*</span>
            </label>
            <select
              id="rfq-product"
              name="product"
              className="field"
              required
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              aria-invalid={errors.product ? true : undefined}
              aria-describedby={errors.product ? "rfq-product-error" : undefined}
            >
              <option value="">Select a product type</option>
              {products.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name}
                </option>
              ))}
              <option value="other">Other</option>
            </select>
            {errors.product && (
              <p id="rfq-product-error" className="field-error">
                {errors.product}
              </p>
            )}
          </div>
          <Field name="medium" label="Medium / chemical" required errors={errors} />
          <Field name="concentration" label="Concentration (%)" inputMode="decimal" errors={errors} />
          <Field name="temperature" label="Operating temperature (°C)" inputMode="decimal" errors={errors} />
          <Field name="pressure" label="Operating pressure" errors={errors} hint="Include the unit, for example bar(g) or atmospheric" />
          <Field name="capacity" label="Capacity / size" errors={errors} hint="For example 100 m³, or diameter x height" />
          <Field name="quantity" label="Quantity" inputMode="numeric" errors={errors} />
          <div>
            <label htmlFor="rfq-moc" className="field-label">
              Preferred MOC
            </label>
            <select id="rfq-moc" name="moc" className="field" defaultValue="">
              <option value="">Select a material</option>
              {mocOptions.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <Field name="requiredBy" label="Required by" type="date" errors={errors} />
          <div className="sm:col-span-2">
            <label htmlFor="rfq-message" className="field-label">
              Message
            </label>
            <textarea id="rfq-message" name="message" rows={5} className="field" />
          </div>
        </div>
      </fieldset>

      <fieldset className="mt-12 border-t border-rule pt-8">
        <legend className="mb-6 bg-white pr-3 text-[18px] font-semibold text-navy">Drawings and datasheets</legend>
        <label htmlFor="rfq-files" className="field-label">
          Attachments
        </label>
        <p id="rfq-files-hint" className="field-hint !mt-0 mb-3">
          PDF, DWG, DXF, XLSX or JPG. Several files allowed, up to 25 MB in total.
        </p>
        <input
          id="rfq-files"
          type="file"
          name="files"
          multiple
          accept={ALLOWED_EXT.map((e) => `.${e}`).join(",")}
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
          aria-describedby={`rfq-files-hint${errors.files ? " rfq-files-error" : ""}`}
          aria-invalid={errors.files ? true : undefined}
          className="block w-full border border-dashed border-[#a9b0bf] bg-panel p-4 text-[14px] file:mr-4 file:border-0 file:bg-navy file:px-4 file:py-2.5 file:font-semibold file:text-white hover:border-navy"
        />
        {files.length > 0 && (
          <ul className="mt-4 border-t border-rule text-[14px]" aria-label="Selected files">
            {files.map((f) => (
              // Change blindness: a file that was just added flashes yellow for a moment.
              <li key={f.name + f.size} className="flash-change flex items-center justify-between gap-4 border-b border-rule py-2">
                <span className="truncate">{f.name}</span>
                <span className="flex shrink-0 items-center gap-4">
                  <span className="tnum text-grey">{(f.size / 1048576).toFixed(2)} MB</span>
                  <button type="button" className="font-semibold text-navy underline underline-offset-4" onClick={() => setFiles(files.filter((x) => x !== f))}>
                    Remove<span className="sr-only"> {f.name}</span>
                  </button>
                </span>
              </li>
            ))}
            <li className={`tnum pt-2 text-[13px] ${total > MAX_TOTAL_BYTES ? "text-[#c22f1c]" : "text-grey"}`}>Total {(total / 1048576).toFixed(2)} MB of 25 MB</li>
          </ul>
        )}
        {errors.files && (
          <p id="rfq-files-error" className="field-error">
            {errors.files}
          </p>
        )}
      </fieldset>

      <div className="mt-10 border-t border-rule pt-8">
        <div className="flex items-start gap-3">
          <input
            id="rfq-consent"
            type="checkbox"
            name="consent"
            value="yes"
            className="mt-1 h-5 w-5 shrink-0 accent-navy"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "rfq-consent-error" : undefined}
          />
          <label htmlFor="rfq-consent" className="text-[15px]">
            I agree that THERMODRAIN may use these details to respond to my enquiry. <span aria-hidden="true">*</span>
          </label>
        </div>
        {errors.consent && (
          <p id="rfq-consent-error" className="field-error">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <button type="submit" className="btn btn-primary min-w-[200px] disabled:opacity-60" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send request"}
          {status !== "sending" && (
            <span aria-hidden="true" className="btn-arrow">
              →
            </span>
          )}
        </button>
      </div>
      {status === "sending" && (
        <SendSteps
          current={phase}
          steps={[
            "Checking your details",
            files.length ? `Uploading ${files.length} ${files.length === 1 ? "file" : "files"} (${(total / 1048576).toFixed(1)} MB) · ${pct}%` : "Packing your process data",
            "Sending to our engineering team",
          ]}
        />
      )}
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  autoComplete,
  placeholder,
  inputMode,
  hint,
  errors,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  hint?: string;
  errors: Errors;
}) {
  const id = `rfq-${name}`;
  const err = errors[name];
  const describedBy = [hint ? `${id}-hint` : "", err ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        className="field"
        required={required}
        aria-required={required || undefined}
        autoComplete={autoComplete}
        placeholder={placeholder}
        inputMode={inputMode}
        aria-invalid={err ? true : undefined}
        aria-describedby={describedBy}
      />
      {hint && (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      )}
      {err && (
        <p id={`${id}-error`} className="field-error">
          {err}
        </p>
      )}
    </div>
  );
}

