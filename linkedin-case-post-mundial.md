# Post comercial de LinkedIn — SiteTeste (Mundial Telhas e Bobinas)

**Projeto:** 1Oliveira/SiteTeste · protótipo/estudo de caso de landing page, com marca e dados fictícios
**Branch:** `multica/uphi-7-gerar-post-comercial-de-linkedin-do` · PR #4 (continuação do PR #3, já mergeado)
**Segmento do protótipo:** captação de orçamentos rápidos de telhas e bobinas via WhatsApp (catálogo em `/#produtos`)
**Preview (público):** https://site-teste-fv10z2eah-up-hill1.vercel.app/#produtos
**Imagens do post:** `docs/linkedin-case/01-hero-desktop.png`, `docs/linkedin-case/02-produtos-mobile.png`, `docs/linkedin-case/03-formulario-mobile.png`

> **Nota de verificação:**
> Inspecionados diretamente no repositório: `apps/web/app/page.tsx`, `apps/web/app/layout.tsx`, `hero.tsx`, `products-section.tsx`, `thickness-section.tsx`, `trust-strip.tsx`, `contact-section.tsx`, `quote-form.tsx`, `apps/web/lib/site.ts` e o diff do commit `95bc1a2` (UPHI-6, QA/responsividade/SEO).
> O projeto foi rodado localmente (`next build` + `next start` em `apps/web`, porta 3456) e as 3 imagens abaixo foram capturadas com Playwright/Chromium no ambiente local: 0 erros de console/pageerror e sem overflow horizontal em 390 px.
> **Preview revalidado em 27/12/2026:** `https://site-teste-fv10z2eah-up-hill1.vercel.app/` responde `HTTP 200` com o HTML real da página (`<title>Telhas de Aluzinco e Bobinas sob Medida | Mundial Telhas e Bobinas</title>`), sem redirect de login, sem `set-cookie` de proteção e sem `x-vercel-protection`; `/images/og-mundial-telhas.jpg` também responde 200. O preview **não está mais sob autenticação** e pode ser linkado no post.
> **Natureza do projeto:** é um protótipo. Marca ("Mundial Telhas e Bobinas"), telefone `(45) 99999-9999`, e-mail, CNPJ e depoimentos em `lib/site.ts` são fictícios — o post diz isso explicitamente. Os dados aparecem na barra superior do print 01 e como placeholder no campo WhatsApp do print 03; se o protótipo virar cliente real, trocar e regerar as imagens.

---

## Texto pronto para copiar e colar (Opção 1 + hashtags)

```text
Peguei um problema real de vendas — orçamento de telha perdido no WhatsApp — e resolvi com um protótipo de landing page.
Do design ao deploy: estrutura, copy, código e QA feitos por mim.

O desafio do nicho: distribuidora de telhas e bobinas vende por m², espessura e perfil, e o cliente não sabe o que pedir. A maioria das páginas só coloca um botão de WhatsApp solto — e a conversa morre antes de virar orçamento.

O que eu construí neste protótipo:
→ Landing page completa em Next.js (App Router) + TypeScript + Tailwind CSS v4, com componentes shadcn/ui (Tabs, Dialog, Accordion, Select, Table, Sheet, Badge) em um monorepo com o pacote de UI separado.
→ Jornada de conversão desenhada do zero: catálogo em abas de telhas, bobinas e acessórios, guia "0,43 mm ou 0,50 mm?", FAQ e um formulário que valida os dados e monta a mensagem do WhatsApp com nome, cidade, produto e metragem já organizados.
→ Acabamento de produto: responsividade testada em 375, 390 e 430 px no Playwright sem overflow horizontal nem erro de console; build, lint e typecheck limpos; acessibilidade (skip link, labels, alts) e SEO com metadata, OpenGraph e JSON-LD LocalBusiness.

É um protótipo com marca e dados fictícios, feito para demonstrar o que eu entrego: design, copy, código e QA na mesma mão.
Página no ar: https://site-teste-fv10z2eah-up-hill1.vercel.app/
Se você precisa de uma landing page assim para o seu negócio, me chama no DM. 💻

#DesenvolvimentoWeb #NextJS #FrontEnd #LandingPage #TypeScript
```

Imagens para anexar no carrossel (nessa ordem): `docs/linkedin-case/01-hero-desktop.png` → `docs/linkedin-case/02-produtos-mobile.png` → `docs/linkedin-case/03-formulario-mobile.png`.

---

## Opção 1 — Direto & Problema/Solução

Peguei um problema real de vendas — orçamento de telha perdido no WhatsApp — e resolvi com um protótipo de landing page.
Do design ao deploy: estrutura, copy, código e QA feitos por mim.

**O desafio do nicho**
Distribuidora de telhas e bobinas vende por m², espessura e perfil, e o cliente não sabe o que pedir. A maioria das páginas só coloca um botão de WhatsApp solto — e a conversa morre antes de virar orçamento. O protótipo "Mundial Telhas e Bobinas" (marca fictícia) foi feito para fechar esse caminho: informar, qualificar e entregar o pedido pronto no WhatsApp.

**O que foi estruturado**
→ Landing page completa em Next.js (App Router) + TypeScript + Tailwind CSS v4, com componentes shadcn/ui (Tabs, Dialog, Accordion, Select, Table, Sheet, Badge) em um monorepo com o pacote de UI separado.
→ Jornada de conversão desenhada do zero: catálogo em abas de telhas, bobinas e acessórios, guia "0,43 mm ou 0,50 mm?", FAQ e um formulário que valida os dados e monta a mensagem do WhatsApp com nome, cidade, produto e metragem já organizados.
→ Acabamento de produto: responsividade testada em 375, 390 e 430 px no Playwright sem overflow horizontal nem erro de console; build, lint e typecheck limpos; acessibilidade (skip link, labels, alts) e SEO com metadata, OpenGraph e JSON-LD LocalBusiness.

É um protótipo com marca e dados fictícios, feito para demonstrar o que eu entrego: design, copy, código e QA na mesma mão. Página no ar: https://site-teste-fv10z2eah-up-hill1.vercel.app/ — e se você precisa de uma landing page assim para o seu negócio, me chama no DM. 💻

---

## Opção 2 — Bastidores & Velocidade de Entrega

Sem mockup parado: abri o repositório, estruturei as seções, escrevi a copy, codifiquei, testei no celular e publiquei.
O resultado é um protótipo de landing page para distribuidora de telhas e bobinas, com o código no GitHub e a página no ar.

**O desafio do nicho**
Landing page costuma terminar no "site bonito": ninguém mede se o visitante entende a oferta, se o botão abre o WhatsApp com o pedido preenchido e se a página funciona em celular de verdade. Neste protótipo, esse foi o checklist desde o primeiro commit — e o segmento de telhas serviu de teste porque o cliente chega sem saber espessura, perfil ou metragem.

**O que foi estruturado**
→ Arquitetura de seções com um objetivo cada: hero com proposta clara, catálogo em abas com Dialog de detalhes, comparativo de espessuras em tabela, obras, depoimentos, FAQ em Accordion e formulário de orçamento — todos revisados em 375, 390 e 430 px.
→ Código de produção, mesmo sendo protótipo: Next.js 16 + TypeScript + Tailwind CSS v4, componentes shadcn/ui em pacote compartilhado (`packages/ui`) e dados centralizados em `lib/site.ts` para trocar produto, preço e copy sem tocar no layout.
→ Prova de que funciona: Playwright nos breakpoints mobile, 0 erro de console, build/lint/typecheck sem erros, SEO local com OpenGraph 1200×630 e JSON-LD LocalBusiness, e dados de contato de exemplo isolados na configuração.

Protótipo com marca e dados fictícios — o que interessa aqui é o processo: design, copy, código e QA na mesma mão. Página no ar: https://site-teste-fv10z2eah-up-hill1.vercel.app/ — quer uma assim para o seu negócio? Me chama no DM. 🔨

---

## Sugestão de Mídia Visual

### Imagens prontas para publicar (capturadas do projeto rodando localmente)

| Ordem | Arquivo | Dimensão | O que aparece |
|---|---|---|---|
| 1 | `docs/linkedin-case/01-hero-desktop.png` | 1280×720 | Hero no desktop: título "Telhas e bobinas de aluzinco para a sua obra não parar.", proposta de 48h, botões "Pedir orçamento agora" e "Conhecer produtos" |
| 2 | `docs/linkedin-case/02-produtos-mobile.png` | 390×844 | Seção `#produtos` no mobile: título, abas Telhas · Bobinas · Acessórios e início do catálogo |
| 3 | `docs/linkedin-case/03-formulario-mobile.png` | 390×844 | Formulário "Seu orçamento em até 2h úteis" no mobile, com campos de nome, WhatsApp, cidade, metragem e produto |

- Links diretos (branch do PR #4):
  - https://raw.githubusercontent.com/1Oliveira/SiteTeste/multica/uphi-7-gerar-post-comercial-de-linkedin-do/docs/linkedin-case/01-hero-desktop.png
  - https://raw.githubusercontent.com/1Oliveira/SiteTeste/multica/uphi-7-gerar-post-comercial-de-linkedin-do/docs/linkedin-case/02-produtos-mobile.png
  - https://raw.githubusercontent.com/1Oliveira/SiteTeste/multica/uphi-7-gerar-post-comercial-de-linkedin-do/docs/linkedin-case/03-formulario-mobile.png
- Após o merge no `main`, trocar `multica/uphi-7-gerar-post-comercial-de-linkedin-do` por `main` na URL.

**Vídeo de 15s (opcional — para gravar depois, em viewport mobile de 390 px, sem narração, com legendas):**

| Tempo | Cena |
|---|---|
| 0–3s | Hero: título "Telhas e bobinas de aluzinco para a sua obra não parar." e botão "Pedir orçamento agora" |
| 3–8s | Scroll até `/#produtos`, alternar as abas Telhas → Bobinas → Acessórios e abrir "Detalhes" de um produto (Dialog) |
| 8–12s | Rolar até o formulário, preencher e mostrar a mensagem já montada abrindo no WhatsApp |
| 12–15s | Fechamento com o nome do negócio: "Mundial Telhas e Bobinas — resposta em até 2h úteis" |

**Sobre o preview e os dados:**
- O preview `https://site-teste-fv10z2eah-up-hill1.vercel.app/` está **público** (verificado em 27/12/2026, HTTP 200 sem login) e pode ser colado no post — inclusive como prova do protótipo.
- Deixe explícito no post (já está no texto) que o projeto é um **protótipo com marca e dados fictícios**: telefone, e-mail, CNPJ, endereço e depoimentos em `lib/site.ts` são de exemplo.
- Se for gravar o WhatsApp recebendo a mensagem, use um número de teste e esconda dados pessoais.

---

## 3 a 5 Hashtags Estratégicas

#DesenvolvimentoWeb #NextJS #FrontEnd #LandingPage #TypeScript
