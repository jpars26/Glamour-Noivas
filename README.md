# Glamour Noivas ✨

Site-vitrine da **Glamour Noivas**: noivas, **ternos**, debutantes, festa & madrinhas, **daminhas** e **pajens**.

Mesma base técnica do site da Iara Noivas (React + Vite + Tailwind + GSAP + Firebase Hosting + Jest + GitHub Actions), mas com **identidade visual, rotas e recursos próprios**, para as duas lojas não parecerem o mesmo site.

## O que é igual à Iara (o padrão)

| Recurso | Onde |
|---|---|
| React 19 + Vite + Tailwind + GSAP (animações ao rolar) | `frontend/` |
| Catálogo em arquivos JS, um por categoria | `frontend/src/data/catalog/` |
| Filtros por cor, modelo e código na URL (link filtrado compartilhável) | `hooks/useCatalogFilters.js` |
| Favoritos + envio da lista pelo WhatsApp | `context/SelectionContext.jsx` |
| Compartilhar peça (WhatsApp / link direto pelo código) | `components/ProductCard.jsx` |
| Formulário salvo no Firestore | `components/ScheduleForm.jsx` |
| SEO por página com `react-helmet-async` | `components/Seo.jsx` |
| Testes Jest + Testing Library | `frontend/src/tests/` |
| Deploy automático no Firebase Hosting a cada push na `main` | `.github/workflows/deploy.yml` |

## O que é diferente (para não ficar igual)

**Identidade visual**
- Paleta do logo oficial: **magenta + dourado** sobre fundo claro rosado (a Iara usa bone/preto/vinho). Cores em `frontend/src/index.css`.
- **Monograma GN** do logo (`Monogram.jsx`) no topo da home, no rodapé, na página Sobre, no favicon e nas peças sem foto.
- Tipografia **Cormorant Garamond + Jost + logotipo em caligrafia (Pinyon Script)** (a Iara usa Fraunces/Manrope/Space Grotesk).
- Fotos em **moldura de arco** e botões em **pílula** (a Iara usa cantos retos).
- Elemento de assinatura: o **brilho de 4 pontas** ✦ (a Iara usa a "etiqueta de tecido").
- Hero com **colagem de arcos** e brilhos piscando (a Iara abre com vídeo).

**Estrutura e navegação**
- Entrada por **momento**: "Qual é o seu momento?" (O sim · O noivo · Os 15 anos · A celebração · Infantil).
- Faixa no topo com atalho para as 6 categorias.
- Rotas em português: `/colecoes`, `/colecoes/daminhas`, `/minha-selecao`, `/sobre`, `/contato`.

**Recursos exclusivos**
- **Filtro por idade** em daminhas/pajens ("4 anos", "6 anos"…), no lugar do tamanho P/M/G. Ternos filtram pela numeração (44 a 56).
- **Selo "2 em 1"** para vestidos de debutante com saia removível.
- **Minha Seleção** agrupada por momento, com o botão "Agendar prova com estas peças".
- **Agendamento de prova** com ocasião + data do evento (a Iara tem um contato genérico).
- **FAQ por categoria** (cada momento com as suas dúvidas).

**Melhorias técnicas em relação à Iara**
- Configuração do Firebase em `frontend/.env.production` (pública por natureza; quem protege o banco são as regras em `firestore.rules`). Os agendamentos aparecem no Console do Firebase > Firestore > `agendamentos`.
- O Firebase só é baixado quando alguém envia o formulário, e as páginas são carregadas sob demanda (o site fica bem mais leve).
- Os favoritos são **relidos** do navegador ao voltar ao site (na Iara eles eram salvos, mas não eram carregados de volta).
- Regras do Firestore validam os campos do agendamento.
- Todos os dados da loja (telefone, endereço, redes) num arquivo só: `src/config/store.js`.

## Mais ideias para diferenciar (próximos passos)
1. **Guia dos 15 anos**: página com a troca de looks (entrada, valsa, balada) e a lista do que reservar.
2. **Paleta do casamento**: a noiva escolhe 2–3 cores e o site filtra madrinhas e daminhas que combinam.
3. **Contagem regressiva** para a data do evento salva no agendamento ("faltam 87 dias: hora da prova das crianças").
4. **Pacotes** com preço fechado (ex.: noiva + 2 daminhas + 1 pajem).
5. **Galeria "Glamour Real"** com fotos de clientes filtradas por momento.
6. **Lookbook de debutante** em formato stories (vertical, deslizando).

## SEO (Google e assistentes de IA)

- **Pré-renderização:** o `npm run build` gera um HTML completo para cada página (`scripts/prerender.js` + `src/entry-server.jsx`). Robôs que não executam JavaScript, como os da maioria das IAs, leem o conteúdo inteiro.
- **Títulos e descrições** de cada página ficam em `src/seo/meta.js`, e os das coleções nos campos `seo*` de `src/data/categories.js`. Todos mencionam Pouso Alegre (MG).
- **Dados estruturados** (`src/seo/schema.js`): loja (`ClothingStore`, com endereço, horários, WhatsApp e coleções), perguntas frequentes (`FAQPage`) e trilha de navegação (`BreadcrumbList`).
- **Gerados no build:** `sitemap.xml`, `robots.txt` (libera buscadores e IAs) e `llms.txt` (resumo da loja para IAs).
- **Imagem de compartilhamento:** `public/og-image.jpg` (1200×630).
- **Domínio próprio:** ao apontar o domínio para o Firebase, troque `siteUrl` em `src/config/store.js`.

## Como rodar

```bash
cd frontend
npm install
npm run dev        # http://localhost:3000
npm test           # testes
npm run build      # gera frontend/build
```

Sem `.env.local`, o formulário de agendamento abre direto o WhatsApp. Para salvar no Firestore, copie `frontend/.env.example` para `frontend/.env.local` e preencha.

## Checklist para colocar no ar
- [ ] Preencher `frontend/src/config/store.js` (WhatsApp, endereço, redes, ano de fundação) e o `index.html` (cidade e domínio no SEO).
- [x] Criar o projeto no Firebase (`glamour-noivas`, Firestore em São Paulo) e o app web.
- [x] Publicar as regras: `firebase deploy --only firestore:rules`.
- [x] GitHub: secret `FIREBASE_SERVICE_ACCOUNT` (o deploy publica em https://glamour-noivas.web.app a cada push na `main`).
- [ ] Trocar os produtos de exemplo em `frontend/src/data/catalog/*.js` pelos reais.
- [ ] Fotos: colocar os originais em `frontend/src/assets/images/originais/<categoria>/`, rodar `npm run optimize-images` e importar o `.webp` no catálogo (`image: foto`).
- [ ] Trocar os depoimentos de exemplo (`src/data/testimonials.js`) e o texto da página Sobre.
- [ ] Logo oficial: substituir `src/components/Logo.jsx` e `public/favicon.svg`.

## Estrutura

```
frontend/src
├── config/        store.js (dados da loja), firebase.js
├── data/          categories.js (metadados + FAQ), catalog/*.js, colors.js, testimonials.js
├── context/       SelectionContext (Minha Seleção)
├── hooks/         useCatalogFilters, useReveal, useParallax
├── components/    Header, Footer, Hero, MomentPicker, ProductCard, FilterBar, ScheduleForm…
├── pages/         Home, Coleções, Categoria, Minha Seleção, Sobre, Contato
├── utils/         whatsapp.js, share.js, productFilters.js
└── tests/
```
