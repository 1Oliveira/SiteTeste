import { SectionHeading } from "@/components/landing/section-heading"
import { processSteps } from "@/lib/site"

export function ProcessSection() {
  return (
    <section className="section-pad bg-background">
      <div className="container-page flex flex-col gap-10">
        <SectionHeading
          align="center"
          eyebrow="Como funciona"
          title={
            <>
              Do primeiro contato à{" "}
              <span className="text-brand">entrega na obra.</span>
            </>
          }
          description="Um processo simples, com prazo claro e acompanhamento humano em cada etapa. Você fala com gente que entende de cobertura metálica."
        />

        <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          <div className="bg-border absolute top-11 right-[12%] left-[12%] hidden h-px lg:block" />
          {processSteps.map((step) => (
            <div
              key={step.step}
              className="bg-card relative flex flex-col gap-3 rounded-2xl border p-5 sm:p-6"
            >
              <span className="bg-brand text-brand-foreground relative z-10 grid size-11 place-items-center rounded-full text-sm font-bold shadow-sm">
                {step.step}
              </span>
              <h3 className="text-steel mt-1 text-base font-bold">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <p className="text-muted-foreground mx-auto max-w-xl text-center text-xs leading-relaxed">
          Orçamento sem compromisso · Atendimento em até 2h úteis de segunda a
          sexta · Entrega programada com você
        </p>
      </div>
    </section>
  )
}
