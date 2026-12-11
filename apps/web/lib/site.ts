export const site = {
  name: "Mundial Telhas e Bobinas",
  shortName: "Mundial",
  tagline: "Telhas e bobinas de aluzinco",
  description:
    "Distribuidora de telhas de aluzinco, bobinas de aço e acessórios sob medida para obras residenciais, comerciais e industriais no Oeste do Paraná.",
  phoneDisplay: "(45) 99999-9999",
  phoneRaw: "5545999999999",
  whatsappBase: "https://wa.me/5545999999999",
  email: "comercial@mundialtelhas.com.br",
  address: "Av. das Torres, 1420 — Vila A, Cascavel/PR",
  hours: "Seg a sex, 7h30 às 18h · Sáb, 8h às 12h",
  cnpj: "12.345.678/0001-90",
  founded: 2009,
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  maps: "https://maps.google.com/?q=Cascavel+PR",
} as const

export function whatsappLink(message?: string) {
  if (!message) return site.whatsappBase
  return `${site.whatsappBase}?text=${encodeURIComponent(message)}`
}

export const navLinks = [
  { label: "Produtos", href: "#produtos" },
  { label: "Espessuras", href: "#espessuras" },
  { label: "A Mundial", href: "#sobre" },
  { label: "Obras", href: "#obras" },
  { label: "Dúvidas", href: "#faq" },
] as const

export const stats = [
  { value: "15+", label: "anos de mercado" },
  { value: "4.200+", label: "obras atendidas" },
  { value: "850 mil", label: "m² de telha por ano" },
  { value: "48h", label: "prazo médio de entrega" },
] as const

export type Product = {
  slug: string
  name: string
  description: string
  image: string
  badge?: string
  price: string
  priceNote: string
  specs: { label: string; value: string }[]
  highlights: string[]
}

export type ProductCategory = {
  id: string
  label: string
  title: string
  description: string
  products: Product[]
}

export const productCategories: ProductCategory[] = [
  {
    id: "telhas",
    label: "Telhas",
    title: "Telhas de aluzinco prontas para a sua obra",
    description:
      "Perfis ondulado e trapezoidal com corte sob medida, de 0,43 mm e 0,50 mm. Produção própria e estoque permanente.",
    products: [
      {
        slug: "telha-ondulada-aluzinco",
        name: "Telha Ondulada Aluzinco",
        description:
          "O perfil clássico para coberturas residenciais, sítios e galpões leves. Ondas uniformes, encaixe preciso e excelente custo por m².",
        image: "/images/telha-ondulada.webp",
        badge: "Mais vendida",
        price: "R$ 32,90",
        priceNote: "/m² · 0,43 mm",
        specs: [
          { label: "Espessuras", value: "0,43 mm ou 0,50 mm" },
          { label: "Largura útil", value: "1,08 m" },
          { label: "Comprimento", value: "Até 12 m sob medida" },
          { label: "Revestimento", value: "Aluzinco AZ150" },
        ],
        highlights: [
          "Garantia de fábrica de até 10 anos",
          "Corte no comprimento exato da cobertura",
          "Pronta entrega para retirada ou frete",
        ],
      },
      {
        slug: "telha-trapezoidal-aluzinco",
        name: "Telha Trapezoidal Aluzinco",
        description:
          "Maior rigidez e vão livre para coberturas comerciais e industriais. Perfil trapezoidal que reduz o número de terças e agiliza a montagem.",
        image: "/images/telha-trapezoidal.webp",
        badge: "Alta resistência",
        price: "R$ 37,90",
        priceNote: "/m² · 0,43 mm",
        specs: [
          { label: "Espessuras", value: "0,43 mm ou 0,50 mm" },
          { label: "Largura útil", value: "1,00 m" },
          { label: "Vão entre terças", value: "Até 2,50 m" },
          { label: "Revestimento", value: "Aluzinco AZ150" },
        ],
        highlights: [
          "Indicada para galpões e indústrias",
          "Até 30% menos terças na estrutura",
          "Garantia de fábrica de até 15 anos",
        ],
      },
    ],
  },
  {
    id: "bobinas",
    label: "Bobinas",
    title: "Bobinas de aço com laudo e procedência",
    description:
      "Bobinas de aluzinco e galvalume para perfiladeiras, serralherias e indústrias. Faturamento por tonelada, com corte e entrega programada.",
    products: [
      {
        slug: "bobina-aluzinco-043",
        name: "Bobina Aluzinco 0,43 mm",
        description:
          "Bobina de aço aluzinco AZ150 para linha de perfiladeiras e produção de telhas. Superfície uniforme, boa conformabilidade e alta resistência à corrosão.",
        image: "/images/bobinas-aco.webp",
        badge: "Pronta entrega",
        price: "Sob consulta",
        priceNote: "por tonelada",
        specs: [
          { label: "Espessura", value: "0,43 mm" },
          { label: "Revestimento", value: "Aluzinco AZ150" },
          { label: "Largura", value: "1.200 mm" },
          { label: "Peso por bobina", value: "3 a 5 toneladas" },
        ],
        highlights: [
          "Laudo de qualidade em todas as bobinas",
          "Ideal para perfiladeiras e serralherias",
          "Entrega programada para indústrias",
        ],
      },
      {
        slug: "bobina-galvalume-050",
        name: "Bobina Galvalume 0,50 mm",
        description:
          "Alta resistência à corrosão para aplicações estruturais e telhas de maior vão. Acabamento metálico uniforme e excelente desempenho em ambientes agressivos.",
        image: "/images/bobina-galvalume.webp",
        badge: "Alta durabilidade",
        price: "Sob consulta",
        priceNote: "por tonelada",
        specs: [
          { label: "Espessura", value: "0,50 mm" },
          { label: "Revestimento", value: "Galvalume AZ150" },
          { label: "Largura", value: "1.200 mm" },
          { label: "Peso por bobina", value: "4 a 6 toneladas" },
        ],
        highlights: [
          "Melhor desempenho em regiões litorâneas",
          "Indicada para telhas de grande vão",
          "Faturamento por tonelada com nota fiscal",
        ],
      },
    ],
  },
  {
    id: "acessorios",
    label: "Acessórios",
    title: "Acessórios dobrados sob medida",
    description:
      "Cumeeiras, rufos, calhas e condutores no comprimento do seu projeto. Dobra de precisão e o mesmo aço das telhas, para um acabamento uniforme.",
    products: [
      {
        slug: "cumeeiras-rufos",
        name: "Cumeeiras e Rufos",
        description:
          "Peças de arremate dobradas sob medida para vedar encontros, cumeeiras e beirais. Acabamento limpo, sem infiltrações e com a mesma tonalidade da cobertura.",
        image: "/images/cumeeira-rufo.webp",
        price: "R$ 18,90",
        priceNote: "/metro linear",
        specs: [
          { label: "Chapa", value: "Aluzinco 0,43 ou 0,50 mm" },
          { label: "Comprimento", value: "Até 3 m por peça" },
          { label: "Dobra", value: "Sob medida do projeto" },
          { label: "Prazo", value: "2 a 4 dias úteis" },
        ],
        highlights: [
          "Dobra conforme o ângulo da sua cobertura",
          "Peças com acabamento galvanizado",
          "Orçamento pela planta ou medida no local",
        ],
      },
      {
        slug: "calhas-condutores",
        name: "Calhas e Condutores",
        description:
          "Calhas e tubos de aço galvanizado para captação de água da chuva. Medidas de 15 a 40 cm e comprimentos sob medida para fachadas e galpões.",
        image: "/images/calhas.webp",
        price: "R$ 42,00",
        priceNote: "/metro linear",
        specs: [
          { label: "Espessura", value: "0,50 mm" },
          { label: "Larguras", value: "15, 20, 30 e 40 cm" },
          { label: "Comprimento", value: "Sob medida até 6 m" },
          { label: "Acabamento", value: "Galvanizado" },
        ],
        highlights: [
          "Fabricação no comprimento da fachada",
          "Bocais, curvas e emendas incluídos",
          "Projeto de captação sob consulta",
        ],
      },
    ],
  },
]

export const thicknessSpecs = {
  "043": {
    id: "043",
    label: "0,43 mm",
    badge: "Econômica",
    summary:
      "A escolha certa para residências, sítios e galpões leves. Excelente custo-benefício com a garantia de fábrica de 10 anos.",
    rows: [
      { label: "Peso aproximado", value: "3,6 kg/m²" },
      { label: "Largura útil", value: "1,08 m (ondulada) · 1,00 m (trapezoidal)" },
      { label: "Vão entre terças", value: "Até 1,80 m" },
      { label: "Resistência ao vento", value: "Média-alta" },
      { label: "Garantia de fábrica", value: "10 anos" },
      { label: "Aplicação indicada", value: "Residências, sítios e galpões leves" },
      { label: "Preço de referência", value: "A partir de R$ 32,90/m²" },
    ],
  },
  "050": {
    id: "050",
    label: "0,50 mm",
    badge: "Mais resistente",
    summary:
      "Para vãos maiores, telhados industriais e regiões de vento forte. Mais espessura, mais rigidez e garantia de 15 anos contra corrosão.",
    rows: [
      { label: "Peso aproximado", value: "4,2 kg/m²" },
      { label: "Largura útil", value: "1,08 m (ondulada) · 1,00 m (trapezoidal)" },
      { label: "Vão entre terças", value: "Até 2,50 m" },
      { label: "Resistência ao vento", value: "Alta" },
      { label: "Garantia de fábrica", value: "15 anos" },
      { label: "Aplicação indicada", value: "Indústrias, comércios e grandes vãos" },
      { label: "Preço de referência", value: "A partir de R$ 37,90/m²" },
    ],
  },
} as const

export const benefits = [
  {
    icon: "truck",
    title: "Entrega em até 48h",
    description:
      "Frota própria para Cascavel e toda a região Oeste do Paraná. Seu material chega na obra no prazo combinado.",
  },
  {
    icon: "factory",
    title: "Preço direto da distribuidora",
    description:
      "Sem intermediários. Negociação direta com estoque próprio e condições especiais para volume.",
  },
  {
    icon: "ruler",
    title: "Corte sob medida",
    description:
      "Telhas no comprimento exato da cobertura. Menos emendas, menos desperdício e montagem mais rápida.",
  },
  {
    icon: "shield",
    title: "Garantia de fábrica",
    description:
      "Aço aluzinco AZ150 com laudo de qualidade e garantia de até 15 anos contra corrosão.",
  },
  {
    icon: "headset",
    title: "Atendimento técnico",
    description:
      "Equipe especializada para calcular espessura, vão e quantidade de material com base na sua planta.",
  },
  {
    icon: "boxes",
    title: "Estoque permanente",
    description:
      "Mais de 12 mil m² de telhas e bobinas prontas para retirada imediata, em todas as espessuras.",
  },
] as const

export const processSteps = [
  {
    step: "01",
    title: "Envie sua demanda",
    description:
      "Chame no WhatsApp com a metragem, a planta ou apenas a medida do galpão. A gente ajuda a calcular.",
  },
  {
    step: "02",
    title: "Receba o orçamento",
    description:
      "Em até 2 horas úteis você recebe o valor com frete, prazo e opções de pagamento.",
  },
  {
    step: "03",
    title: "Aprove e programe",
    description:
      "Pix, boleto ou cartão em até 12x. Definimos juntos a data de corte e de entrega.",
  },
  {
    step: "04",
    title: "Receba na obra",
    description:
      "Material conferido, identificado e entregue pela nossa frota. Você só se preocupa em montar.",
  },
] as const

export const projects = [
  {
    title: "Galpão logístico",
    location: "Cascavel/PR",
    area: "3.200 m²",
    product: "Trapezoidal 0,50 mm",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Residência em alvenaria",
    location: "Toledo/PR",
    area: "280 m²",
    product: "Ondulada 0,43 mm",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Indústria metalúrgica",
    location: "Marechal Cândido Rondon/PR",
    area: "5.800 m²",
    product: "Trapezoidal 0,50 mm",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Condomínio horizontal",
    location: "Foz do Iguaçu/PR",
    area: "1.150 m²",
    product: "Ondulada 0,43 mm",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Centro de distribuição",
    location: "Medianeira/PR",
    area: "2.400 m²",
    product: "Trapezoidal 0,43 mm",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Casa de alto padrão",
    location: "Cascavel/PR",
    area: "410 m²",
    product: "Ondulada 0,50 mm",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
  },
] as const

export const testimonials = [
  {
    quote:
      "Precisava de 1.200 m² de trapezoidal em uma semana. A entrega chegou em 48h e o corte veio exato, sem nenhuma peça sobrando. Obra sem retrabalho.",
    name: "Rafael Mattos",
    role: "Engenheiro civil · Construtora Mattos",
    city: "Cascavel/PR",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "Atendimento consultivo de verdade. A equipe calculou a espessura ideal para o galpão e economizamos sem perder resistência. Recomendo de olhos fechados.",
    name: "Camila Ferreira",
    role: "Arquiteta · Studio CFA",
    city: "Toledo/PR",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "Compro bobinas todo mês. Preço estável, nota na hora e material com laudo. Uma parceria de anos que nunca me deixou na mão.",
    name: "Sérgio Klein",
    role: "Proprietário · Serralheria Klein",
    city: "Marechal C. Rondon/PR",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
  },
] as const

export const faqs = [
  {
    question: "Vocês entregam fora de Cascavel?",
    answer:
      "Sim. Entregamos em toda a região Oeste do Paraná e também atendemos Santa Catarina e Mato Grosso do Sul. O frete é calculado por cidade e informado no orçamento, sem surpresas.",
  },
  {
    question: "Qual é o prazo de entrega?",
    answer:
      "Para telhas e acessórios em estoque, a entrega acontece em até 48h úteis na região de Cascavel. Bobinas e pedidos de grande volume são programados conforme a produção, com prazo confirmado no orçamento.",
  },
  {
    question: "Qual a diferença entre aluzinco e galvalume?",
    answer:
      "Os dois são aços revestidos com alumínio e zinco. O aluzinco tem foco em resistência à corrosão e é o mais usado em telhas. O galvalume é indicado para aplicações estruturais e ambientes mais agressivos, como regiões litorâneas.",
  },
  {
    question: "Vocês vendem para pessoa física?",
    answer:
      "Sim. Atendemos desde a reforma de uma casa até galpões industriais. Vendemos por metro quadrado, por metro linear ou por tonelada, com nota fiscal e opções de pagamento para pessoa física e jurídica.",
  },
  {
    question: "Fazem corte sob medida?",
    answer:
      "Fazemos. As telhas saem no comprimento exato da sua cobertura, até 12 metros. Também dobramos cumeeiras, rufos, calhas e condutores conforme a medida do projeto.",
  },
  {
    question: "Quais são as formas de pagamento?",
    answer:
      "Aceitamos Pix, boleto, transferência e cartão de crédito em até 12x. Para construtoras e indústrias, temos condições especiais de faturamento e prazos negociados.",
  },
] as const

export const coverageCities = [
  "Cascavel",
  "Toledo",
  "Foz do Iguaçu",
  "Marechal Cândido Rondon",
  "Medianeira",
  "Palotina",
  "Corbélia",
  "Assis Chateaubriand",
  "Santa Tereza do Oeste",
  "Céu Azul",
  "Matelândia",
  "São Miguel do Iguaçu",
] as const
