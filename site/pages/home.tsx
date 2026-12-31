import { Button, CopyButton } from "devign";
import { GROUPS } from "../components";
import { Bookings } from "../parts/bookings";
import { PresetPicker } from "../parts/theme-panel";
import { TextLink } from "../parts/text-link";
import { REPO, componentPath } from "../routes";

export function HomePage() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-14">
      <div className="grid justify-items-start gap-6">
        <h1 className="max-w-[14ch] text-balance text-[clamp(2.25rem,6vw,3.5rem)] font-semibold leading-[1.08] tracking-tight">
          React components that take your colours
        </h1>
        <p className="max-w-[52ch] text-lg text-muted-foreground">
          Built on Radix, Tailwind CSS v4 and Motion. Change a few CSS variables and every component follows, in light and dark.
        </p>
        <div className="flex max-w-full flex-wrap items-center gap-3">
          <Button asChild><a href="/start">Get started</a></Button>
          <CopyButton variant="outline" value="npm install https://github.com/SodiqOgundairo/Devign/releases/download/v3.3.0/devign-3.3.0.tgz">Copy install command</CopyButton>
        </div>
      </div>

      <section aria-labelledby="try" className="grid grid-cols-[minmax(0,1fr)] gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 id="try" className="text-xl font-semibold tracking-tight">Try your colours on it</h2>
          <TextLink href={`${REPO}/blob/main/site/parts/bookings.tsx`} className="text-sm">See the code</TextLink>
        </div>
        <PresetPicker className="xl:hidden" />
        <Bookings />
      </section>

      <section aria-labelledby="all" className="grid gap-10">
        <h2 id="all" className="text-2xl font-semibold tracking-tight">All components</h2>
        {GROUPS.map((group) => (
          <div key={group.title} className="grid gap-3 border-t border-border pt-5 md:grid-cols-[11rem_1fr] md:gap-6">
            <h3 className="font-semibold">{group.title}</h3>
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {group.pages.map((p) => (
                <li key={p.slug}>
                  <TextLink href={componentPath(p.slug)} className="font-medium">{p.title}</TextLink>
                  <p className="mt-0.5 text-sm text-muted-foreground">{p.about.replace(/`/g, "")}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
