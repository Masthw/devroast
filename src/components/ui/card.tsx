import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';

import { tv } from 'tailwind-variants';

const cardVariants = tv({
  base: 'w-full border border-border p-5 flex flex-col gap-3',
  variants: {
    variant: {
      default: 'bg-card',
      bordered: 'border-border-primary',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

const Card = forwardRef<HTMLDivElement, CardProps>(({ className, children, ...props }, ref) => {
  return (
    <div className={cardVariants({ className })} ref={ref} {...props}>
      {children}
    </div>
  );
});
Card.displayName = 'Card';

const cardHeaderVariants = tv({
  base: 'flex items-center gap-2',
});

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className={cardHeaderVariants({ className })} ref={ref} {...props}>
        {children}
      </div>
    );
  }
);
CardHeader.displayName = 'CardHeader';

const cardTitleVariants = tv({
  base: 'font-mono text-sm text-foreground',
});

export interface CardTitleProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

const CardTitle = forwardRef<HTMLDivElement, CardTitleProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className={cardTitleVariants({ className })} ref={ref} {...props}>
        {children}
      </div>
    );
  }
);
CardTitle.displayName = 'CardTitle';

const cardDescriptionVariants = tv({
  base: 'font-mono text-xs text-muted-foreground leading-relaxed',
});

export interface CardDescriptionProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

const CardDescription = forwardRef<HTMLDivElement, CardDescriptionProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className={cardDescriptionVariants({ className })} ref={ref} {...props}>
        {children}
      </div>
    );
  }
);
CardDescription.displayName = 'CardDescription';

export { Card, CardHeader, CardTitle, CardDescription, cardVariants };
