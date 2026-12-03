import { BrandMark } from "./brand-mark";

type BrandLockupProps = {
  variant?: "stacked" | "horizontal";
  tone?: "light" | "dark";
  heading?: boolean;
  className?: string;
};

export function BrandLockup({
  variant = "stacked",
  tone = "light",
  heading = false,
  className = "",
}: BrandLockupProps) {
  const Wordmark = heading ? "h1" : "span";

  const isHorizontal = variant === "horizontal";

  const primaryColor =
    tone === "light"
      ? "text-velora-ivory"
      : "text-velora-forest";

  const secondaryColor =
    tone === "light"
      ? "text-velora-champagne"
      : "text-velora-forest";

  return (
    <div
      className={`
        inline-flex items-center
        ${
          isHorizontal
            ? "flex-row gap-4"
            : "flex-col gap-7"
        }
        ${className}
      `}
    >
      <BrandMark
        className={`
          shrink-0
          ${secondaryColor}
          ${
            isHorizontal
              ? "h-12 w-12 md:h-14 md:w-14"
              : "h-20 w-20 md:h-24 md:w-24"
          }
        `}
      />

      <div className="flex flex-col items-center">
        <Wordmark
          className={`
            font-serif font-medium leading-none
            ${primaryColor}
            ${
              isHorizontal
                ? "text-3xl tracking-[0.15em] md:text-4xl"
                : "pl-[0.18em] text-[clamp(3rem,11vw,8rem)] tracking-[0.18em]"
            }
          `}
        >
          VELORA
        </Wordmark>

        <span
          className={`
            uppercase
            ${secondaryColor}
            ${
              isHorizontal
                ? "mt-2 text-[7px] tracking-[0.3em]"
                : "mt-5 text-[10px] tracking-[0.4em] md:text-xs"
            }
          `}
        >
          Coastal Retreat
        </span>
      </div>
    </div>
  );
}