# Post comercial de LinkedIn — SiteTeste (Mundial Telhas e Bobinas)

**Projeto:** 1Oliveira/SiteTeste · branch `multica/uphi-6-revis-o-de-qa-responsividade-mobile-e` · PR #2 mergeado (commit `a0b0c97a`)
**Segmento:** captação de orçamentos rápidos de telhas e bobinas via WhatsApp (catálogo em `/#produtos`)
**Preview:** https://site-teste-fv10z2eah-up-hill1.vercel.app/#produtos (protegido por autenticação na Vercel — ver "Sugestão de Mídia Visual")

> **Nota de verificação (o que foi inspecionado no código):**
> Inspecionados diretamente no repositório: `apps/web/app/page.tsx`, `apps/web/app/layout.tsx`, `hero.tsx`, `products-section.tsx`, `thickness-section.tsx`, `trust-strip.tsx`, `contact-section.tsx`, `quote-form.tsx`, `apps/web/lib/site.ts` e o diff do commit `95bc1a2` (UPHI-6, QA/responsividade/SEO).
> Não foi possível abrir o preview visualmente (autenticação Vercel) nem rodar o site nesta sessão — as afirmações abaixo vêm do código, não de renderização. O rascunho de referência `/data/linkedin-case-post-mundial.md` não estava presente na sessão e não foi usado.
> Observação para antes de publicar: em `lib/site.ts`, o telefone `(45) 99999-9999`, o e-mail `comercial@mundialtelhas.com.br` e o CNPJ `12.345.678/0001-90` têm aparência de dados de exemplo. Trocar pelos dados reais antes de divulgar o link ou gravar vídeo.

---

## Opção 1 — Direto & Problema/Solução

Seu cliente pergunta o preço da telha no WhatsApp e a sua equipe começa um interrogatório.
Espessura, largura, cidade, metragem — quando o orçamento sai, ele já comprou em outro lugar.

**O desafio do nicho**
Distribuidora de telhas e bobinas vende por m², espessura e perfil. O cliente não sabe o que pedir e o vendedor repete as mesmas perguntas o dia inteiro. Orçamento que chega depois do concorrente vira "obrigado, já resolvi".

**O que foi estruturado**
→ Catálogo em abas em `/#produtos` — telha ondulada e trapezoidal, bobinas de aluzinco e galvalume e acessórios, cada item com espessura, largura útil, garantia e preço de referência, e botão de orçamento que já leva o produto escrito na mensagem.
→ Guia "0,43 mm ou 0,50 mm?" e FAQ com entrega, prazo, pagamento e nota fiscal — o cliente chega no orçamento sem precisar perguntar o básico.
→ Formulário que monta a mensagem: nome, WhatsApp, cidade, produto, metragem e detalhes vão para o WhatsApp organizados. A equipe recebe o pedido pronto e só responde com valor e prazo.

Quer esse fluxo de orçamento na sua página? Chama no DM ou no WhatsApp que eu te mostro a página funcionando. 📲

---

## Opção 2 — Bastidores & Velocidade de Entrega

Repositório criado num dia. Landing page da Mundial Telhas e Bobinas entregue e revisada logo em seguida — implementação e QA no mesmo dia.
Nada de mockup parado: catálogo, guia técnico, formulário e WhatsApp prontos para uso.

**O desafio do nicho**
A maioria das distribuidoras que encomenda site recebe um "briefing" e some. Aqui o caminho foi fechado do começo ao fim: apresentar o produto, tirar a dúvida e abrir o WhatsApp com o pedido preenchido. E o QA olhou o que o cliente usa de verdade — o celular.

**O que foi estruturado**
→ Página com uma seção e um objetivo: hero com a proposta clara (entrega em até 48h, corte sob medida), catálogo em abas, comparativo de espessuras, obras, depoimentos, FAQ e contato — com botão de WhatsApp no topo e flutuante no mobile.
→ Componentes no padrão shadcn/ui (Tabs, Dialog, Accordion, Select, Table, Sheet, Badge) para trocar produto, preço e texto sem mexer no layout.
→ QA que não é só print de tela: responsividade testada em 375, 390 e 430 px sem overflow horizontal nem erro de console; build, lint e typecheck limpos; metadata, OpenGraph e JSON-LD LocalBusiness para busca local em Cascavel e Oeste do PR.

Tem distribuidora ou loja que empaca no "me manda o orçamento no WhatsApp"? Chama no DM que eu abro o código e mostro o que mudaria no seu caso. 🔧

---

## Sugestão de Mídia Visual

**Vídeo de 15s (recomendado — gravar em viewport mobile de 390 px, sem narração, com legendas):**

| Tempo | Cena |
|---|---|
| 0–3s | Hero: título "Telhas e bobinas de aluzinco para a sua obra não parar." e botão "Pedir orçamento agora" |
| 3–8s | Scroll até `/#produtos`, alternar as abas Telhas → Bobinas → Acessórios e abrir "Detalhes" de um produto (Dialog) |
| 8–12s | Rolar até o formulário, preencher e mostrar a mensagem já montada abrindo no WhatsApp |
| 12–15s | Fechamento com o nome do negócio: "Mundial Telhas e Bobinas — resposta em até 2h úteis" |

**Alternativa em carrossel (3 prints):**
1. Hero no desktop (proposta + botões).
2. Catálogo em abas com um card de produto aberto.
3. WhatsApp recebendo a mensagem montada pelo formulário — borrar nome, telefone e cidade.

**Cuidado com o preview privado (obrigatório antes de publicar):**
- O link `https://site-teste-fv10z2eah-up-hill1.vercel.app/` está protegido por autenticação da Vercel. Libere o Deployment Protection (ou publique no domínio final — o `layout.tsx` já aponta o canonical para `mundialtelhasebobinas.com.br`) **antes** de colar qualquer link no post.
- Enquanto estiver protegido, use apenas prints/vídeo gravados do ambiente liberado. Nunca publique link que pede login: o decisor clica uma vez, vê a tela de login e descarta o seu trabalho.
- Se for gravar o WhatsApp recebendo a mensagem, use um número de teste e esconda dados pessoais.

---

## 3 a 5 Hashtags Estratégicas

#Telhas #CoberturaMetálica #AçoAluzinco #OrçamentoViaWhatsApp #LandingPageDeConversão
