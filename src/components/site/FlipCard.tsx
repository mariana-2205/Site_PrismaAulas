import { RotateCw } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Cartão que vira ao passar o mouse, clicar ou tocar.
 * Funciona só com CSS (uma caixa de seleção escondida guarda o estado), sem depender
 * de script nem de efeitos 3D que variam entre navegadores. As regras estão em styles.css.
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
  return (
    <label className={cn("flip-card w-full cursor-pointer rounded-3xl text-left select-none", className)}>
      <input type="checkbox" className="flip-toggle sr-only" aria-label={`${label}: virar cartão`} />
      <span className={cn("flip-face flip-front flex flex-col justify-between rounded-3xl p-8", frontClassName)}>
        {front}
        <span className="inline-flex items-center gap-2 text-sm font-semibold opacity-70">
          <RotateCw className="size-4" aria-hidden="true" /> Passe o mouse ou clique para virar
        </span>
      </span>
      <span className={cn("flip-face flip-back flex flex-col rounded-3xl bg-hot p-8 text-primary-foreground", backClassName)}>
        {back}
      </span>
    </label>
  );
}
