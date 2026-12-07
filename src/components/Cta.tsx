import { CtaForm } from "./CtaForm";
import { FadeUp, Lines } from "./motion";
import { Avatars, Label, Ph } from "./ui";

export function CtaSection({
  title = ["Let's build a", "clearer business"],
  body = "Whether you're preparing to raise, untangling operations or planning the next stage of growth, our team will help you take the next step with confidence.",
}: {
  title?: string[];
  body?: string;
}) {
  return (
    <section className="px-2.5 sm:px-3">
      <div className="relative isolate overflow-hidden rounded-[24px] text-white sm:rounded-[28px]">
        <Ph label="Flow image: team in a glass-walled Dhaka office, soft blue haze" tone="navy" className="absolute inset-0" showLabel={false} variant={3} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c1c4d]/90 via-[#16307a]/70 to-[#1d4fd8]/40" />
        <div className="relative mx-auto grid max-w-[1240px] gap-12 px-6 py-14 sm:px-10 sm:py-16 lg:grid-cols-[1fr_520px] lg:gap-16">
          <div className="flex flex-col justify-between gap-12">
            <div>
              <Label light>Let&apos;s connect</Label>
              <h2 className="mt-5 text-[40px] leading-[1.02] font-medium tracking-[-0.04em] sm:text-[58px]">
                <Lines lines={title} />
              </h2>
              <FadeUp delay={0.2}>
                <p className="mt-6 max-w-[440px] text-[15.5px] leading-relaxed text-white/75">{body}</p>
              </FadeUp>
            </div>
            <Avatars light sub="Trusted by" caption="40+ founders & leadership teams" />
          </div>
          <FadeUp delay={0.15}>
            <div className="rounded-[22px] border border-white/20 bg-white/12 p-5 backdrop-blur-xl sm:p-7">
              <CtaForm glass />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
