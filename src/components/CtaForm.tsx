"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { services } from "@/content/services";

const topics = [...services.map((s) => s.name), "Fundraising", "Virtual CFO", "Something else"];

/** mailto form used in the CTA band and on the contact page. */
export function CtaForm({ glass = false, withCompany = false }: { glass?: boolean; withCompany?: boolean }) {
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: "", phone: "", email: "", company: "", topic: "", message: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF((x) => ({ ...x, [k]: e.target.value }));

  const lbl = `text-[13.5px] ${glass ? "text-white" : "text-fg"}`;

  if (sent) {
    return (
      <div className={`flex min-h-[340px] flex-col justify-center ${glass ? "text-white" : ""}`}>
        <p className="font-display text-[28px] tracking-[-0.03em]">Thank you, {f.name.split(" ")[0] || "there"}.</p>
        <p className={`mt-3 text-[15px] ${glass ? "text-white/75" : "text-muted"}`}>
          Your email app should have opened with the message. Press send and we&apos;ll reply within one business day.
        </p>
        <button type="button" onClick={() => setSent(false)} className="mt-6 self-start text-[14px] font-medium underline underline-offset-4">
          Edit message
        </button>
      </div>
    );
  }

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const body = `Name: ${f.name}\nEmail: ${f.email}\nPhone: ${f.phone}${withCompany ? `\nCompany: ${f.company}` : ""}\nService: ${f.topic || "Not sure yet"}\n\n${f.message}`;
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${f.topic || "General"}`)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className={lbl}>Full name</span>
          <input required className="field" placeholder="Your name" value={f.name} onChange={set("name")} autoComplete="name" />
        </label>
        <label className="grid gap-2">
          <span className={lbl}>{withCompany ? "Email" : "Phone number"}</span>
          {withCompany ? (
            <input required type="email" className="field" placeholder="you@company.com" value={f.email} onChange={set("email")} autoComplete="email" />
          ) : (
            <input className="field" placeholder="+880 1XXX-XXXXXX" value={f.phone} onChange={set("phone")} autoComplete="tel" />
          )}
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className={lbl}>{withCompany ? "Company" : "Email address"}</span>
          {withCompany ? (
            <input className="field" placeholder="Company name" value={f.company} onChange={set("company")} autoComplete="organization" />
          ) : (
            <input required type="email" className="field" placeholder="you@company.com" value={f.email} onChange={set("email")} autoComplete="email" />
          )}
        </label>
        <label className="grid gap-2">
          <span className={lbl}>{withCompany ? "Phone" : "Select a service"}</span>
          {withCompany ? (
            <input className="field" placeholder="+880 1XXX-XXXXXX" value={f.phone} onChange={set("phone")} autoComplete="tel" />
          ) : (
            <Select value={f.topic} onChange={set("topic")} />
          )}
        </label>
      </div>
      {withCompany && (
        <label className="grid gap-2">
          <span className={lbl}>Select a service</span>
          <Select value={f.topic} onChange={set("topic")} />
        </label>
      )}
      <label className="grid gap-2">
        <span className={lbl}>Message</span>
        <textarea
          required
          rows={withCompany ? 6 : 4}
          className="field resize-y"
          placeholder="Where is the business today, and where do you want it to be?"
          value={f.message}
          onChange={set("message")}
        />
      </label>
      <button
        type="submit"
        className="mt-1 w-full rounded-full bg-[#12245a] py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-[#1c3a8f] dark:bg-accent dark:hover:bg-accent-hover"
      >
        Send message
      </button>
    </form>
  );
}

function Select({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <span className="relative">
      <select className="field appearance-none pr-10" value={value} onChange={onChange}>
        <option value="">Choose a service…</option>
        {topics.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
      <svg className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </span>
  );
}
