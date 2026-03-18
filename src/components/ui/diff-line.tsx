import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';

import { tv, type VariantProps } from 'tailwind-variants';

const diffLineVariants = tv({
  base: 'flex gap-2 px-4 py-2 font-mono text-sm',
  variants: {
    variant: {
      removed: 'bg-red-950/50',
      added: 'bg-green-950/50',
      context: '',
    },
  },
  defaultVariants: {
    variant: 'context',
  },
});

const diffPrefixVariants = tv({
  base: 'w-4 font-mono font-bold',
  variants: {
    variant: {
      removed: 'text-accent-red',
      added: 'text-accent-green',
      context: 'text-muted-foreground',
    },
  },
  defaultVariants: {
    variant: 'context',
  },
});

type DiffLineVariant = VariantProps<typeof diffLineVariants>['variant'];

export interface DiffLineProps extends HTMLAttributes<HTMLDivElement> {
  variant?: DiffLineVariant;
  prefix?: '+' | '-' | ' ';
  children?: ReactNode;
}

const DiffLine = forwardRef<HTMLDivElement, DiffLineProps>(
  ({ className, variant, prefix = ' ', children, ...props }, ref) => {
    const resolvedVariant = variant ?? 'context';
    const resolvedPrefix = prefix;

    return (
      <div
        className={diffLineVariants({ variant: resolvedVariant, className })}
        ref={ref}
        {...props}
      >
        <span className={diffPrefixVariants({ variant: resolvedVariant })}>{resolvedPrefix}</span>
        <span
          className={
            resolvedVariant === 'removed'
              ? 'text-muted-foreground'
              : resolvedVariant === 'added'
                ? 'text-foreground'
                : 'text-muted-foreground'
          }
        >
          {children}
        </span>
      </div>
    );
  }
);
DiffLine.displayName = 'DiffLine';

export { DiffLine, diffLineVariants };
