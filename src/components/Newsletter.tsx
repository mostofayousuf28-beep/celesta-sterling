"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { ArrowUpRight } from "./ui";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <form
      className="mt-6"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Newsletter signup")}&body=${encodeURIComponent(`Please add ${email} to the Celesta newsletter.`)}`;
        setDone(true);
      }}
    >
      <div className="flex max-w-[340px] gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          aria-label="Your email"
          className="min-w-0 flex-1 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-[14.5px] text-white placeholder:text-white/40 outline-none focus:border-cyan-300/60"
        />
        <button type="submit" aria-label="Subscribe" className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-white/15 bg-white/5 transition-colors hover:bg-white hover:text-[#12245a]">
          <ArrowUpRight />
        </button>
      </div>
      <p className="mt-2.5 text-[12.5px] text-white/50">{done ? "Thanks! Check your email app to confirm." : "Your data is handled with discretion."}</p>
    </form>
  );
}
