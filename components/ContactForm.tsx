"use client";

import { useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { EMAIL_RE } from "@/lib/rfq-schema";
import { wait } from "@/lib/xhr";
import { SendSteps, SuccessTick } from "./FormFeedback";

export default function ContactForm() {
  const ref = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [phase, setPhase] = useState(0);

  const validate = (fd: FormData) => {
    const e: Record<string, string> = {};
    const g = (k: string) => String(fd.get(k) ?? "").trim();
    if (!g("name")) e.name = "Enter your name.";
    if (!g("email")) e.email = "Enter your email address.";
    else if (!EMAIL_RE.test(g("email"))) e.email = "Enter an email address in the format name@company.com.";
    if (!g("message")) e.message = "Enter a message.";
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const fd = new FormData(ref.current!);
    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length) {
      ref.current?.querySelector<HTMLElement>(`#c-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    setPhase(0);
    try {
      await wait(300);
      setPhase(1);
      const res = await fetch("/enquiry/contact", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setPhase(2);
        await wait(300);
        track("contact_submit");
        setStatus("done");
      } else {
        if (data.errors) setErrors(data.errors);
        setMsg(data.message || "Please check the highlighted fields.");
        setStatus("error");
      }
    } catch {
      setMsg("We could not reach the server. Please email info@thermodraintanksandvessels.com.");
      setStatus("error");
    }
  };

  if (status === "done")
    return (
      <div role="status" className="border-t-2 border-navy pt-6">
        <SuccessTick />
        <h3 className="mt-4">Thank you, your message has been sent</h3>
        <p className="mt-3">We will get back to you shortly.</p>
      </div>
    );

  const f = (name: string, label: string, opts: { type?: string; required?: boolean; auto?: string } = {}) => (
    <div>
      <label htmlFor={`c-${name}`} className="field-label">
        {label}
        {opts.required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={`c-${name}`}
        name={name}
        type={opts.type ?? "text"}
        autoComplete={opts.auto}
        className="field"
        aria-required={opts.required || undefined}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `c-${name}-error` : undefined}
      />
      {errors[name] && (
        <p id={`c-${name}-error`} className="field-error">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form
      ref={ref}
      noValidate
      onSubmit={onSubmit}
      className="space-y-5"
      {...{ toolname: "contact_thermodrain", tooldescription: "Send a message to THERMODRAIN Tanks & Vessels' sales team. Fields: name, email, company, phone, message." }}
    >
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {f("name", "Name", { required: true, auto: "name" })}
        {f("company", "Company", { auto: "organization" })}
        {f("email", "Email", { type: "email", required: true, auto: "email" })}
        {f("phone", "Phone", { type: "tel", auto: "tel" })}
      </div>
      <div>
        <label htmlFor="c-message" className="field-label">
          Message<span aria-hidden="true"> *</span>
        </label>
        <textarea
          id="c-message"
          name="message"
          rows={5}
          className="field"
          aria-required
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "c-message-error" : undefined}
        />
        {errors.message && (
          <p id="c-message-error" className="field-error">
            {errors.message}
          </p>
        )}
      </div>
      {status === "error" && msg && (
        <p role="alert" className="field-error">
          {msg}
        </p>
      )}
      <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "sending" && <SendSteps current={phase} steps={["Checking your message", "Sending it to our sales team"]} />}
    </form>
  );
}
