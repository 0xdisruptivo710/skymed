# SkyMed — Site Institucional

Site da **SkyMed Comércio & Serviços LTDA** — engenharia clínica para hospitais e
clínicas (Itaboraí/RJ, desde 2015). Redesign do antigo `engskymed.com.br`, que era
uma landing page de construtor genérico, transformado em um site profissional e
dinâmico de múltiplas páginas.

## Stack

- [Astro](https://astro.build) 4 (site estático, ótimo SEO, build rápido)
- [Tailwind CSS](https://tailwindcss.com) 3
- [Phosphor Icons](https://phosphoricons.com) (via CDN)
- Fonte [Manrope](https://fonts.google.com/specimen/Manrope) (Google Fonts)

## Estrutura

```
src/
  data/site.ts          # Dados de contato, navegação, serviços, diferenciais (fonte única)
  layouts/Base.astro    # Shell: <head>, header, rodapé, WhatsApp, scripts de animação
  components/
    Header.astro        # Cabeçalho fixo + menu mobile
    Footer.astro        # Rodapé com contato real
    WhatsappFloat.astro # Botão flutuante de WhatsApp
    QuoteForm.astro     # Formulário que abre o WhatsApp já preenchido (sem backend)
    ServiceCard.astro   # Card de serviço (Home)
    PageHeader.astro    # Faixa de título das páginas internas
  pages/
    index.astro         # Home
    servicos.astro      # Serviços (detalhe)
    sobre.astro         # Sobre / missão / valores
    contato.astro       # Contato + formulário + mapa
  styles/global.css     # Tokens e classes customizadas (reveal, botões, etc.)
public/
  favicon.svg
  logo-original.webp    # Logo antigo (caso queira reusar no lugar do wordmark)
  robots.txt
.aidesigner/            # Artefato de design gerado pelo AIDesigner (referência)
```

## Comandos

```bash
npm install      # instala dependências
npm run dev      # servidor de desenvolvimento (http://localhost:4321)
npm run build    # gera o site estático em dist/
npm run preview  # serve o build de produção localmente
```

## Identidade visual

- **Azul-marinho** `#0B2A4A` — confiança / estrutura
- **Vermelho** `#FD121E` — energia / marca (CTAs e acentos)
- **Branco** `#FFFFFF` e **cinza-claro** `#F4F6F8` — base
- **Texto** `#1A1A1A`

## Observações de conteúdo

Os números e afirmações de conformidade foram mantidos **verdadeiros e genéricos**
de propósito (ex.: "desde 2015", "conformidade com as normas da ANVISA"), sem citar
certificações específicas (ISO, RDC, RBC) que precisam de confirmação. Atualize em
`src/data/site.ts` e nas páginas quando tiver os dados oficiais.

## Deploy

O site é estático (`dist/`). Pode ser publicado em Vercel, Netlify, Cloudflare Pages
ou qualquer hospedagem de arquivos estáticos. Para a Vercel: framework "Astro",
build `npm run build`, output `dist`.
