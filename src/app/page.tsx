import { BrandLockup } from "@/components/ui/brand-lockup";

export default function Home() {
  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-velora-forest px-6 py-24 text-center text-velora-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 border border-velora-champagne/20 md:inset-8"
      />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
        <p className="mb-12 text-[10px] font-medium uppercase tracking-[0.4em] text-velora-champagne md:text-xs">
          The Art of Escape
        </p>

        <BrandLockup
          variant="stacked"
          tone="light"
          heading
        />

        <div className="my-10 h-px w-12 bg-velora-champagne/50 md:my-14" />

        <p className="font-serif text-3xl font-normal italic md:text-5xl">
          Where the sea meets serenity.
        </p>

        <p className="mt-5 max-w-md text-xs leading-relaxed text-velora-ivory/70 md:text-sm">
          An intimate Mediterranean retreat, inspired by
          the rhythm of the coast.
        </p>
      </div>

      <footer className="mt-12 px-8 text-center md:mt-16">
        <p className="text-[9px] uppercase tracking-[0.2em] text-velora-champagne/80 md:text-[10px]">
          An independent concept by THURFORM
        </p>
      </footer>
    </main>
  );
}