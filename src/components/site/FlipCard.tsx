import { RotateCw } from "lucide-react";
import { useState, type KeyboardEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Cartão que vira ao passar o mouse, clicar ou tocar. O estado fica só em `flipped`,
 * então cada clique sempre muda o lado visível.
 */
export function FlipCard({
  label,
  front,
  back,
  className,
  frontClassName,
  backClassName,
}: {
  label: string;
  front: ReactNode;
  back: ReactNode;
  className?: string;
  frontClassName?: string;
  backClassName?: string;
}) {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={toggle}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setFlipped(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setFlipped(false);
      }}
      onKeyDown={onKeyDown}
      data-flipped={flipped ? "true" : "false"}
      aria-pressed={flipped}
      aria-label={`${label}. Clique para ${flipped ? "voltar" : "virar"}.`}
      className={cn(
        "flip-card w-full cursor-pointer rounded-3xl text-left select-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden",
        className,
      )}
    >
      <div className="flip-inner">
        <div className={cn("flip-face flex flex-col justify-between rounded-3xl p-8", frontClassName)}>
          {front}
          <p className="inline-flex items-center gap-2 text-sm font-semibold opacity-70">
            <RotateCw className="size-4" aria-hidden="true" /> Passe o mouse ou clique para virar
          </p>
        </div>
        <div className={cn("flip-face flip-back flex flex-col rounded-3xl bg-hot p-8 text-primary-foreground", backClassName)}>
          {back}
        </div>
      </div>
    </div>
  );
}
