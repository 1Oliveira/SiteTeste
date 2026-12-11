import type { Metadata, Viewport } from "next"
import { Archivo, Geist, Geist_Mono } from "next/font/google"

import "@workspace/ui/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { coverageCities, site } from "@/lib/site"
import { cn } from "@workspace/ui/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const fontDisplay = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

const siteUrl = "https://mundialtelhasebobinas.com.br"
const ogImage = {
  url: "/images/og-mundial-telhas.jpg",
  width: 1200,
  height: 630,
  alt: "Mundial Telhas e Bobinas — telhas de aluzinco e bobinas sob medida em Cascavel/PR",
}

const title =
  "Telhas de Aluzinco e Bobinas sob Medida | Mundial Telhas e Bobinas"
const description =
  "Orçamento rápido de telhas de aluzinco, bobinas de aço e acessórios em Cascavel e todo o Oeste do PR. Corte sob medida, nota fiscal e entrega em até 48h. Fale agora no WhatsApp."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Mundial Telhas e Bobinas",
  },
  description,
  applicationName: site.name,
  category: "business",
  keywords: [
    "telha de aluzinco Cascavel",
    "telha trapezoidal Cascavel",
    "telha ondulada aluzinco",
    "bobina de aço Cascavel",
    "bobina de aluzinco",
    "bobina de galvalume",
    "distribuidora de telhas Cascavel",
    "cobertura metálica Oeste do Paraná",
    "orçamento de telhas",
    "telhas com entrega em 48h",
  ],
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: site.name,
    title,
    description:
      "Telhas, bobinas de aço e acessórios sob medida com entrega em até 48h em Cascavel e região. Peça seu orçamento no WhatsApp.",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Telhas, bobinas de aço e acessórios sob medida com entrega em até 48h em Cascavel e região. Peça seu orçamento no WhatsApp.",
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1b2430",
  colorScheme: "light",
}

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HardwareStore",
  "@id": `${siteUrl}/#business`,
  name: site.name,
  url: siteUrl,
  image: `${siteUrl}${ogImage.url}`,
  description: site.description,
  telephone: `+${site.phoneRaw}`,
  email: site.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. das Torres, 1420 — Vila A",
    addressLocality: "Cascavel",
    addressRegion: "PR",
    addressCountry: "BR",
  },
  areaServed: coverageCities.map((city) => ({
    "@type": "City",
    name: city,
  })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:30",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "12:00",
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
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
