import { ArrowRight, Check, Info, Ruler } from "lucide-react"

import { buttonVariants } from "@workspace/ui/components/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/tabs"
import { cn } from "@workspace/ui/lib/utils"

import { SectionHeading } from "@/components/landing/section-heading"
import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { thicknessSpecs, whatsappLink } from "@/lib/site"

const highlights = [
  "Residências, sítios e galpões leves: 0,43 mm atende com folga.",
  "Grandes vãos, indústria e vento forte: 0,50 mm é a escolha segura.",
  "Enviamos a ficha técnica completa do aço em qualquer pedido.",
]

export function ThicknessSection() {
  return (
    <section id="espessuras" className="section-pad bg-steel-soft border-y">
      <div className="container-page grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
        <div className="flex min-w-0 flex-col gap-6">
          <SectionHeading
            eyebrow="Guia técnico"
            title={
              <>
                Qual espessura escolher:{" "}
                <span className="text-brand">0,43 mm ou 0,50 mm?</span>
              </>
            }
            description="A diferença está no peso, na resistência estrutural e no custo por metro quadrado. Na dúvida, nossa equipe calcula com você."
          />

          <ul className="flex flex-col gap-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm">
                <span className="bg-brand/15 text-brand mt-0.5 grid size-5 shrink-0 place-items-center rounded-full">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                <span className="text-muted-foreground leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="bg-cream flex flex-col gap-3 rounded-2xl border p-5">
            <div className="flex items-center gap-2">
              <Ruler className="text-brand size-4" />
              <p className="text-steel text-sm font-bold">
                Calcule o material da sua obra
              </p>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Envie a planta, a metragem ou a foto do telhado. Retornamos com a
              espessura ideal, a quantidade de telhas e o valor com frete.
            </p>
            <a
              href={whatsappLink(
                "Olá! Preciso de ajuda para escolher a espessura da telha de aluzinco. Podem calcular para mim?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-brand text-brand-foreground hover:bg-brand/90 h-10 w-full gap-2 font-semibold sm:w-fit"
              )}
            >
              <WhatsAppIcon className="size-4" />
              Falar com um especialista
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>

        <div className="bg-background shadow-soft min-w-0 rounded-2xl border p-4 sm:p-6">
          <Tabs defaultValue={thicknessSpecs["043"].id} className="gap-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <TabsList className="h-auto w-full justify-start gap-1 rounded-xl bg-muted p-1 sm:w-auto">
                {Object.values(thicknessSpecs).map((thickness) => (
                  <TabsTrigger
                    key={thickness.id}
                    value={thickness.id}
                    className="h-10 flex-1 px-4 sm:flex-none"
                  >
                    {thickness.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              <span className="text-muted-foreground flex items-center gap-1.5 text-xs">
                <Info className="size-3.5" />
                Comparativo por perfil ondulado
              </span>
            </div>

            {Object.values(thicknessSpecs).map((thickness) => (
              <TabsContent
                key={thickness.id}
                value={thickness.id}
                className="flex flex-col gap-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-brand text-brand-foreground rounded-full px-2.5 py-1 text-[0.68rem] font-bold tracking-wide uppercase">
                    {thickness.badge}
                  </span>
                  <span className="text-steel text-sm font-semibold">
                    {thickness.label} · Aluzinco AZ150
                  </span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {thickness.summary}
                </p>
                <div className="overflow-x-auto rounded-xl border">
                  <Table>
                    <caption className="sr-only">
                      Comparativo de especificações da telha de aluzinco{" "}
                      {thickness.label}
                    </caption>
                    <TableHeader>
                      <TableRow className="bg-muted/60 hover:bg-muted/60">
                        <TableHead className="text-steel w-[42%] text-xs font-bold tracking-wide whitespace-normal uppercase">
                          Critério
                        </TableHead>
                        <TableHead className="text-steel text-xs font-bold tracking-wide whitespace-normal uppercase">
                          {thickness.label}
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {thickness.rows.map((row) => (
                        <TableRow key={row.label}>
                          <TableCell className="text-muted-foreground py-3 text-sm whitespace-normal">
                            {row.label}
                          </TableCell>
                          <TableCell className="text-steel py-3 text-sm font-medium whitespace-normal">
                            {row.value}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            ))}
          </Tabs>

          <p className="text-muted-foreground mt-5 border-t pt-4 text-xs leading-relaxed">
            * Dimensões de referência para telha ondulada. Para trapezoidal e
            projetos especiais, consulte a ficha técnica do perfil. A garantia
            considera instalação conforme norma e ambiente de exposição.
          </p>
        </div>
      </div>
    </section>
  )
}
