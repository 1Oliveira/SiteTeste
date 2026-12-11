import {
  Boxes,
  Factory,
  Headphones,
  Ruler,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react"

import { SectionHeading } from "@/components/landing/section-heading"
import { benefits } from "@/lib/site"

const iconMap: Record<string, LucideIcon> = {
  truck: Truck,
  factory: Factory,
  ruler: Ruler,
  shield: ShieldCheck,
  headset: Headphones,
  boxes: Boxes,
}

export function BenefitsSection() {
  return (
    <section className="section-pad bg-background">
      <div className="container-page flex flex-col gap-10">
        <SectionHeading
          align="center"
          eyebrow="Por que a Mundial"
          title={
            <>
              Material certo, na hora certa,{" "}
              <span className="text-brand">sem dor de cabeça.</span>
            </>
          }
          description="Somos distribuidores, não apenas vendedores. Do cálculo à entrega na obra, cuidamos de cada etapa para a sua cobertura sair do papel sem atraso."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = iconMap[benefit.icon] ?? ShieldCheck
            return (
              <div
                key={benefit.title}
                className="group bg-card relative flex flex-col gap-4 overflow-hidden rounded-2xl border p-6 transition-shadow hover:shadow-md"
              >
                <span className="font-heading text-steel/5 absolute top-3 right-5 text-5xl font-bold">
                  0{index + 1}
                </span>
                <span className="bg-brand/10 text-brand grid size-11 place-items-center rounded-xl">
                  <Icon className="size-5" />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-steel text-base font-bold">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
