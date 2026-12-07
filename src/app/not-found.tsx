import { PageHero } from "@/components/Hero";
import { Btn } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHero tall title={["404.", "Off the map."]} lead="The page you're looking for has moved or never existed. Let's get you back on course.">
        <div className="mt-10 flex flex-wrap gap-3 border-t border-white/15 pt-6">
          <Btn href="/" variant="white">
            Back to home
          </Btn>
          <Btn href="/contact" variant="glass" arrow={false}>
            Contact us
          </Btn>
        </div>
      </PageHero>
      <div className="h-16" />
    </>
  );
}
