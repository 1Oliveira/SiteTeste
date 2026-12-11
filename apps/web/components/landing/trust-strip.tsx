import { Building2, Factory, Ruler, Wrench } from "lucide-react"

import { site } from "@/lib/site"

const audiences = [
  { icon: Building2, label: "Construtoras" },
  { icon: Ruler, label: "Arquitetos" },
  { icon: Wrench, label: "Serralherias" },
  { icon: Factory, label: "Indústrias" },
]

export function TrustStrip() {
  return (
    <section className="border-b bg-cream">
      <div className="container-page flex flex-col items-start justify-between gap-4 py-5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="text-muted-foreground text-[0.68rem] font-bold tracking-[0.16em] uppercase">
            Atendemos
          </span>
          {audiences.map((audience) => (
            <span
              key={audience.label}
              className="text-steel flex items-center gap-1.5 text-sm font-semibold"
            >
              <audience.icon className="text-brand size-4" />
              {audience.label}
            </span>
          ))}
        </div>
        <p className="text-muted-foreground text-xs">
          Nota fiscal · Laudo técnico · Garantia de fábrica —{" "}
          <span className="text-steel font-semibold">{site.phoneDisplay}</span>
        </p>
      </div>
    </section>
  )
}
