import type { Metadata, Viewport } from "next"
import { Archivo, Geist, Geist_Mono } from "next/font/google"

import "@workspace/ui/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { site } from "@/lib/site"
import { cn } from "@workspace/ui/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const fontDisplay = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Mundial Telhas e Bobinas | Telhas de aluzinco em Cascavel",
    template: "%s | Mundial Telhas e Bobinas",
  },
  description:
    "Telhas de aluzinco onduladas e trapezoidais, bobinas de 0,43 mm e 0,50 mm e acessórios sob medida. Entrega em até 48h em Cascavel e todo o Oeste do Paraná.",
  keywords: [
    "telha de aluzinco",
    "telha trapezoidal",
    "bobina de aluzinco",
    "bobina de galvalume",
    "telhas Cascavel",
    "distribuidora de telhas",
    "cobertura metálica",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  metadataBase: new URL("https://mundialtelhasebobinas.com.br"),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://mundialtelhasebobinas.com.br",
    siteName: site.name,
    title: "Mundial Telhas e Bobinas | Telhas de aluzinco em Cascavel",
    description:
      "Telhas, bobinas de aço e acessórios sob medida com entrega em até 48h na região Oeste do Paraná.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Cobertura residencial em telha metálica aluzinco",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1b2430",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        fontDisplay.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
