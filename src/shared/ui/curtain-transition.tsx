import type { CurtainTransitionProps } from "@/shared/types/curtain-transition.types";

export function CurtainTransition({ children }: CurtainTransitionProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className="curtain fixed inset-0 z-9999 hidden items-center justify-center pointer-events-none md:flex"
      >
        <div className="curtain-brand flex flex-col items-center justify-center gap-2">
          <span className="font-serif-luxury text-2xl sm:text-3xl font-normal tracking-wider text-white">
            Festanova<span className="text-gold font-semibold">Co</span>
          </span>
          <div className="h-0.5 w-12 bg-gold" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-0.75 bg-gold shadow-[0_0_15px_color-mix(in_srgb,var(--gold)_60%,transparent)]" />
      </div>

      <div
        aria-hidden="true"
        className="curtain-back fixed inset-0 z-9998 hidden pointer-events-none md:block"
      />

      <div className="curtain-stage w-full flex-1 flex flex-col">{children}</div>
    </>
  );
}
