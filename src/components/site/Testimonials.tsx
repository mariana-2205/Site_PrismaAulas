import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Passador de comentários: o visitante avança e volta quando quiser. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const current = testimonials[index] ?? testimonials[0];
  const go = (delta: number) => setIndex((i) => (i + delta + total) % total);

  return (
    <div className="mx-auto max-w-3xl">
      <figure aria-live="polite" className="relative rounded-3xl bg-card p-8 text-card-foreground shadow-soft sm:p-12">
        <Quote className="size-10 text-brand-orange" aria-hidden="true" />
        <blockquote key={index} className="animate-rise mt-4 font-display text-2xl leading-snug font-semibold sm:text-3xl">
          “{current.text}”
        </blockquote>
        <figcaption className="mt-6">
          <p className="font-bold">{current.name}</p>
          <p className="text-sm text-muted-foreground">{current.role}</p>
        </figcaption>
      </figure>
      <div className="mt-6 flex items-center justify-center gap-4">
        <Button variant="outline" size="icon-lg" className="rounded-full" onClick={() => go(-1)} aria-label="Comentário anterior">
          <ChevronLeft />
        </Button>
        <div className="flex gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ver comentário de ${t.name}`}
              aria-current={i === index}
              className={cn(
                "h-2.5 rounded-full transition-all",
                i === index ? "w-8 bg-primary" : "w-2.5 bg-foreground/25 hover:bg-foreground/50",
              )}
            />
          ))}
        </div>
        <Button variant="outline" size="icon-lg" className="rounded-full" onClick={() => go(1)} aria-label="Próximo comentário">
          <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
