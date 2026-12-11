"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowRight, Check, ShieldCheck } from "lucide-react"

import { Badge } from "@workspace/ui/components/badge"
import { Button, buttonVariants } from "@workspace/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/tabs"
import { cn } from "@workspace/ui/lib/utils"

import { WhatsAppIcon } from "@/components/landing/whatsapp-icon"
import { SectionHeading } from "@/components/landing/section-heading"
import {
  productCategories,
  whatsappLink,
  type Product,
} from "@/lib/site"

export function ProductsSection() {
  const [selected, setSelected] = React.useState<Product | null>(null)
  const panelRef = React.useRef<HTMLDivElement>(null)

  return (
    <section id="produtos" className="section-pad border-b bg-background">
      <div className="container-page flex flex-col gap-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Linha completa"
            title={
              <>
                Do m² de telha à bobina de aço,{" "}
                <span className="text-brand">tudo em um só lugar.</span>
              </>
            }
            description="Escolha a categoria, confira as especificações e peça seu orçamento direto com a equipe comercial. Estoque permanente e corte sob medida."
          />
          <div className="flex shrink-0 items-center gap-2 rounded-xl border bg-cream px-4 py-3 text-sm">
            <ShieldCheck className="text-brand size-5 shrink-0" />
            <span className="text-muted-foreground">
              <strong className="text-steel font-semibold">Laudo e garantia</strong>{" "}
              em todos os pedidos
            </span>
          </div>
        </div>

        <Tabs
          defaultValue={productCategories[0]?.id ?? "telhas"}
          className="gap-8"
        >
          <TabsList className="h-auto w-full justify-start gap-1 rounded-xl bg-muted p-1 sm:w-auto">
            {productCategories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="h-10 flex-none px-4 text-sm font-semibold sm:px-5"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {productCategories.map((category) => (
            <TabsContent
              key={category.id}
              value={category.id}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-1.5">
                <h3 className="text-steel text-xl font-bold sm:text-2xl">
                  {category.title}
                </h3>
                <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed sm:text-base">
                  {category.description}
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {category.products.map((product) => (
                  <ProductCard
                    key={product.slug}
                    product={product}
                    onDetails={() => setSelected(product)}
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <p className="text-muted-foreground text-xs leading-relaxed">
          * Preços de referência para pagamento à vista e retirada em Cascavel.
          Frete, prazos e disponibilidade são confirmados no orçamento. Valores
          sujeitos a alteração sem aviso prévio.
        </p>
      </div>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
      >
        <DialogContent
          initialFocus={panelRef}
          className="flex max-h-[92svh] flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl [&>[data-slot=dialog-close]]:top-3 [&>[data-slot=dialog-close]]:right-3 [&>[data-slot=dialog-close]]:bg-background/90 [&>[data-slot=dialog-close]]:text-steel [&>[data-slot=dialog-close]]:shadow-sm [&>[data-slot=dialog-close]]:backdrop-blur [&>[data-slot=dialog-close]]:hover:bg-background"
        >
          {selected ? (
            <>
              <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-steel-soft">
                <Image
                  src={selected.image}
                  alt={`${selected.name} da Mundial Telhas e Bobinas`}
                  fill
                  sizes="(max-width: 640px) 92vw, 640px"
                  className="object-cover"
                />
              </div>
              <div
                ref={panelRef}
                tabIndex={-1}
                className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-5 outline-none"
              >
                <DialogHeader className="gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {selected.badge ? (
                      <Badge className="bg-brand text-brand-foreground">
                        {selected.badge}
                      </Badge>
                    ) : null}
                    <span className="text-muted-foreground text-xs font-medium">
                      {selected.price} {selected.priceNote}
                    </span>
                  </div>
                  <DialogTitle className="text-steel text-xl font-bold sm:text-2xl">
                    {selected.name}
                  </DialogTitle>
                  <DialogDescription className="text-sm leading-relaxed">
                    {selected.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border bg-muted/40 p-4">
                    <p className="text-steel mb-3 text-xs font-bold tracking-wider uppercase">
                      Ficha técnica
                    </p>
                    <dl className="space-y-2">
                      {selected.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="flex items-start justify-between gap-3 text-sm"
                        >
                          <dt className="text-muted-foreground">
                            {spec.label}
                          </dt>
                          <dd className="text-steel text-right font-medium">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="rounded-xl border bg-muted/40 p-4">
                    <p className="text-steel mb-3 text-xs font-bold tracking-wider uppercase">
                      Incluso no pedido
                    </p>
                    <ul className="space-y-2">
                      {selected.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm"
                        >
                          <Check className="text-brand mt-0.5 size-4 shrink-0" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <DialogFooter className="mx-0 mb-0 gap-2 border-0 bg-transparent p-0 sm:flex-row">
                  <a
                    href={whatsappLink(
                      `Olá! Quero um orçamento de ${selected.name}. Podem me ajudar?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "bg-brand text-brand-foreground hover:bg-brand/90 h-11 w-full gap-2 font-semibold sm:w-auto"
                    )}
                  >
                    <WhatsAppIcon className="size-4" />
                    Solicitar orçamento
                  </a>
                  <p className="text-muted-foreground text-xs">
                    Atendimento em até 2h úteis.
                  </p>
                </DialogFooter>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  )
}

function ProductCard({
  product,
  onDetails,
}: {
  product: Product
  onDetails: () => void
}) {
  return (
    <article className="group bg-card shadow-soft flex flex-col overflow-hidden rounded-2xl border transition-shadow hover:shadow-lg">
      <div className="bg-steel-soft relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {product.badge ? (
          <Badge className="bg-brand text-brand-foreground absolute top-3 left-3 shadow-sm">
            {product.badge}
          </Badge>
        ) : null}
        <div className="absolute right-3 bottom-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-steel shadow-sm">
          {product.price}{" "}
          <span className="text-muted-foreground font-medium">
            {product.priceNote}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-col gap-2">
          <h4 className="text-steel text-lg font-bold">{product.name}</h4>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {product.description}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-2">
          {product.specs.slice(0, 2).map((spec) => (
            <div
              key={spec.label}
              className="rounded-lg border bg-muted/40 px-3 py-2"
            >
              <dt className="text-muted-foreground text-[0.65rem] font-medium tracking-wide uppercase">
                {spec.label}
              </dt>
              <dd className="text-steel mt-0.5 text-xs font-semibold">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex flex-col gap-2 border-t pt-4 sm:flex-row sm:items-center">
          <a
            href={whatsappLink(
              `Olá! Quero um orçamento de ${product.name}. Podem me ajudar?`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-brand text-brand-foreground hover:bg-brand/90 h-10 flex-1 gap-2 text-sm font-semibold"
            )}
          >
            <WhatsAppIcon className="size-4" />
            Pedir orçamento
          </a>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={onDetails}
            className="h-10 gap-1.5 text-sm"
          >
            Detalhes
            <ArrowRight className="size-3.5" />
          </Button>
        </div>
      </div>
    </article>
  )
}
