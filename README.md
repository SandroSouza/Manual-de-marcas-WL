# Manual de Marcas — WL Studio

Manual de marca em **Next.js (App Router) + React + TypeScript + Tailwind CSS v4**.

## Rodar

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção
npm run lint
```

## Criar o manual de um cliente novo

1. Duplique `src/config/brand.ts` e troque textos, cores, fontes e posts.
2. Coloque as imagens do cliente em `public/brand` e `public/posts`.
3. Fontes: adicione os `.woff2` em `src/fonts` e registre em `src/lib/fonts.ts`.

Nenhum componente precisa mudar.

## Estrutura

```
src/
├── app/                 # rotas, layout e CSS global (tokens do Tailwind)
├── config/brand.ts      # dados do cliente (única fonte de conteúdo)
├── types/brand.ts       # contrato tipado dos dados
├── providers/           # contextos: marca e avisos (toast)
├── hooks/               # useInView, useScrolledPast, useKey...
├── lib/                 # utilitários puros (cores, fontes, cn)
├── components/
│   ├── ui/              # peças reutilizáveis (GlowFrame, Reveal, InfoBlock...)
│   └── layout/          # Navbar, menu, rodapé
└── features/
    ├── home/            # banner, grade de cards e ilustrações
    └── sections/        # registro das seções + uma pasta por tela
```

## Princípios aplicados

- **Responsabilidade única:** cada componente faz uma coisa (ex.: `Swatch` só mostra e copia uma cor; `PostMedia` só desenha um post).
- **Aberto/fechado:** novas seções entram em `features/sections/registry.tsx`; menu, cards, rodapé e navegação se ajustam sozinhos.
- **Substituição de Liskov:** todo post (`image`, `video`, `text`) é renderizado pelo mesmo `PostMedia`.
- **Segregação de interfaces:** cada componente recebe só as props de que precisa.
- **Inversão de dependência:** componentes leem a marca via `useBrand()` (contexto), não importam a configuração concreta.

## Desempenho

- Telas de seção carregadas sob demanda (`next/dynamic`).
- Imagens otimizadas por `next/image` (AVIF/WebP, tamanhos responsivos).
- Fontes locais com `next/font` (sem requisição externa, sem layout shift).
- Animações só com `transform`/`opacity`; a luz dos cards e os vídeos pausam fora da tela.
- Respeita "reduzir movimento" do sistema.
