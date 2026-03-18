# DevRoast - AGENTS.md

## Visão Geral

- **Stack**: Next.js 16 (App Router), Tailwind CSS v4, TypeScript, shiki (syntax highlighting)
- **Fontes**: JetBrains Mono (mono), Geist (sans)
- **Componentes UI**: Composition pattern (Card-like: Root, Header, Title, etc.)

## Estrutura

```
src/
├── app/              # Rotas (Next.js App Router)
│   ├── page.tsx     # Homepage
│   ├── components/  # Página de documentação
│   └── layout.tsx   # Layout global + Navbar
└── components/
    └── ui/          # Componentes reutilizáveis
```

## Padrões

### Componentes UI
- Located in `src/components/ui/`
- Use `forwardRef` + named exports
- Tailwind variants via `tailwind-variants` (tv)
- Composition pattern: `ComponentRoot`, `ComponentSub`, etc.

### Estilização
- Tailwind CSS v4 com `@theme inline`
- Variáveis CSS em `globals.css`
- Classes nativas Tailwind (evitar arbitrários)
- Fonte: `font-mono` para código, `font-sans` para texto

### Arquivos Importantes
- `src/app/globals.css` - Variáveis CSS, theme
- `src/components/ui/AGENTS.md` - Padrões de componentes UI
