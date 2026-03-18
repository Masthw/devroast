import { forwardRef, type ReactNode } from 'react';

import { tv, type VariantProps } from 'tailwind-variants';

const badgeVariants = tv({
  base: 'inline-flex items-center gap-2 font-mono text-xs',
  variants: {
    variant: {
      critical: 'text-accent-red',
      warning: 'text-accent-amber',
      good: 'text-accent-green',
      verdict: 'text-accent-red',
    },
    size: {
      default: '',
      sm: 'text-[10px]',
      lg: 'text-sm',
    },
  },
  defaultVariants: {
    variant: 'good',
    size: 'default',
  },
});

const badgeDotVariants = tv({
  base: 'h-2 w-2 rounded-full',
  variants: {
    variant: {
      critical: 'bg-accent-red',
      warning: 'bg-accent-amber',
      good: 'bg-accent-green',
      verdict: 'bg-accent-red',
    },
  },
  defaultVariants: {
    variant: 'good',
  },
});

type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];
type BadgeSize = VariantProps<typeof badgeVariants>['size'];

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  showDot?: boolean;
  children?: ReactNode;
  className?: string;
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, showDot = true, children }, ref) => {
    return (
      <span className={badgeVariants({ variant, size, className })} ref={ref}>
        {showDot && <span className={badgeDotVariants({ variant })} />}
        {children}
      </span>
    );
  }
);
Badge.displayName = 'Badge';

export { Badge, badgeVariants };
