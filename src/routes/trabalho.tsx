import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, RotateCw } from "lucide-react";
import { useState } from "react";

import { Eyebrow, PageHero } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { cases, method } from "@/lib/site";

export const Route = createFileRoute("/trabalho")({
  head: () => ({
    meta: [
      { title: "Trabalho e cases de sucesso | Prisma Aulas" },
      {
        name: "description",
        content: "Veja resultados de alunos da Prisma Aulas e entenda o método das aulas de matemática e física.",
      },
      { property: "og:title", content: "Trabalho e cases de sucesso | Prisma Aulas" },
      { property: "og:description", content: "Resultados de alunos e o método das aulas do professor Henrique Valença." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TrabalhoPage,
});

function CaseCard({ item }: { item: (typeof cases)[number] }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      data-flipped={flipped}
      aria-pressed={flipped}
      aria-label={`Case de ${item.name}, ${item.subject}. Toque para ${flipped ? "voltar" : "ver o resultado"}.`}
      className="flip-card h-80 w-full cursor-pointer rounded-3xl text-left focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
    >
      <div className="flip-inner">
        <div className="flip-face flex flex-col justify-between rounded-3xl border border-border bg-card p-7">
          <div>
            <p className="text-sm font-bold tracking-wide text-primary uppercase">{item.subject}</p>
            <p className="mt-3 font-display text-4xl font-extrabold">{item.name}</p>
            <p className="mt-1 text-muted-foreground">{item.grade}</p>
          </div>
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <RotateCw className="size-4" aria-hidden="true" /> Passe o mouse para virar
          </p>
        </div>
        <div className="flip-face flip-back flex flex-col justify-between rounded-3xl bg-hot p-7 text-primary-foreground">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-bold tracking-wide uppercase">Antes</p>
              <p className="font-display text-2xl font-extrabold">{item.before}</p>
            </div>
            <div>
              <p className="text-xs font-bold tracking-wide uppercase">Depois</p>
              <p className="font-display text-2xl font-extrabold">{item.after}</p>
            </div>
          </div>
          <p className="text-base font-medium">{item.story}</p>
        </div>
      </div>
    </button>
  );
}

function TrabalhoPage() {
  return (
    <>
      <PageHero
        eyebrow="Trabalho"
        title="Resultados que aparecem no boletim."
        text="Cada aluno chega com uma história diferente. Aqui estão alguns caminhos percorridos e o método por trás deles."
      />

      <section className="container-site py-20">
        <Eyebrow>Cases de sucesso</Eyebrow>
        <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">Vire o cartão e veja a virada.</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {cases.map((item) => (
            <CaseCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="container-site">
          <Eyebrow>Como eu trabalho</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-4xl font-extrabold sm:text-5xl">Do diagnóstico ao resultado, em quatro passos.</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {method.map((step, i) => (
              <li key={step.title} className="rounded-3xl bg-card p-7 shadow-soft">
                <span className="font-display text-5xl font-extrabold text-prisma">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
          <Button asChild variant="hot" size="lg" className="mt-10 h-12 rounded-full px-7 text-base">
            <Link to="/agendamento" hash="horarios">
              Agendar aula experimental <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
