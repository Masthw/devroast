# Padrões de Componentes UI

Este documento define os padrões para criação de componentes UI no projeto.

## Estrutura de Arquivos

```
src/
├── components/
│   └── ui/
│       ├── button.tsx
│       └── [component-name].tsx
└── lib/
    └── utils.ts
```

## Padrões TypeScript

- **Sempre usar named exports** - Nunca usar default exports
- **Extender propriedades nativas** - Compor com tipos do HTML (ex: `ButtonHTMLAttributes<HTMLButtonElement>`)
- **Usar `forwardRef`** - Para permitir ref forwarding quando necessário
- **Definir `displayName`** - Para componentes nomeados com forwardRef

## Padrões Tailwind

- **Usar `tailwind-variants` (tv)** - Para variantes type-safe
- **Não usar `tailwind-merge` com tv** - Passar `className` diretamente na variant
- **Definir `base`** - Classe base aplicada sempre
- **Definir `variants`** - Cada variante é um objeto com suas classes
- **Definir `defaultVariants`** - Valores padrão

### Sintaxe de Classes

O Tailwind v4 usa uma sintaxe mais limpa. Siga estas regras:

#### Data Attributes

```tsx
// ❌ Errado
data-[checked]:bg-primary
data-[checked]:translate-x-[18px]

// ✅ Correto
data-checked:bg-primary
data-checked:translate-x-4.5
```

#### Tamanhos Arbitrários

Sempre que possível, use as classes equivalentes do Tailwind em vez de valores arbitrários:

```tsx
// ❌ Errado
w-[40px]
h-[22px]
p-[3px]
translate-x-[18px]

// ✅ Correto
w-10
h-5.5
p-0.5
translate-x-4.5
```

#### Cores com Valores Arbitrários

```tsx
// ❌ Errado
bg-[#0A0A0A]

// ✅ Correto (se não houver cor nativa)
bg-black
// ou
bg-[#0A0A0A] // ainda funciona para cores personalizadas
```

#### Interpolação de Classes

Para combinar classes condicionais, use `clsx` ao invés de interpolação de template strings:

```tsx
// ❌ Errado
className={`font-mono text-xs ${checked ? 'text-primary' : 'text-muted-foreground'}`}

// ✅ Correto
import { clsx } from "clsx";

className={clsx(
  "font-mono text-xs",
  checked ? "text-primary" : "text-muted-foreground",
)}
```

### Estrutura de Componente com tv

```tsx
import { forwardRef, type ElementHTMLAttributes } from "react";

import { tv, type VariantProps } from "tailwind-variants";

const componentVariants = tv({
  base: "classes-base sempre aplicáveis",
  variants: {
    variant: {
      default: "classes para variante default",
      secondary: "classes para variante secondary",
    },
    size: {
      sm: "classes para tamanho small",
      default: "classes para tamanho default",
      lg: "classes para tamanho large",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export interface ComponentProps
  extends ElementHTMLAttributes<HTMLDivElement>,
    VariantProps<typeof componentVariants> {
  // propriedades específicas do componente
}

const Component = forwardRef<HTMLDivElement, ComponentProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        className={componentVariants({ variant, size, className })}
        ref={ref}
        {...props}
      />
    );
  },
);
Component.displayName = "Component";

export { Component, componentVariants };
```

## Propriedades de Estilo

As seguintes variáveis CSS estão disponíveis em `globals.css`:

### Cores

| Variável | Descrição |
|----------|------------|
| `--color-primary` | Cor primária (verde) |
| `--color-primary-foreground` | Texto sobre cor primária |
| `--color-secondary` | Cor secundária |
| `--color-secondary-foreground` | Texto sobre cor secundária |
| `--color-destructive` | Cor de danger/erro |
| `--color-destructive-foreground` | Texto sobre cor destructive |
| `--color-muted` | Cor muted |
| `--color-muted-foreground` | Texto sobre cor muted |
| `--color-accent` | Cor de destaque |
| `--color-accent-foreground` | Texto sobre cor accent |
| `--color-background` | Cor de fundo |
| `--color-foreground` | Cor do texto |
| `--color-border` | Cor da borda |
| `--color-input` | Cor de input |
| `--color-ring` | Cor do ring (focus) |

### Border Radius

| Variável | Descrição |
|----------|------------|
| `--radius-sm` | 0.25rem |
| `--radius-md` | 0.5rem |
| `--radius-lg` | 0.75rem |

## Criando Novos Componentes

1. Criar arquivo em `src/components/ui/[nome].tsx`
2. Usar o template acima como base
3. Definir as variantes necessárias
4. Exportar named exports
5. Adicionar exemplo na página de documentação
