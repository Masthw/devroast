import { forwardRef, type HTMLAttributes } from 'react';

import { tv } from 'tailwind-variants';

const tableRowVariants = tv({
  base: 'flex items-center gap-6 px-5 py-4 border-b border-border',
});

export interface TableRowProps extends HTMLAttributes<HTMLDivElement> {
  rank: number;
  score: number | string;
  code: string;
  language: string;
}

const TableRow = forwardRef<HTMLDivElement, TableRowProps>(
  ({ className, rank, score, code, language, ...props }, ref) => {
    return (
      <div className={tableRowVariants({ className })} ref={ref} {...props}>
        <div className="w-10 text-muted-foreground font-mono text-sm">#{rank}</div>
        <div className="w-14 font-mono font-bold text-accent-red">{score}</div>
        <div className="flex-1 font-mono text-sm text-muted-foreground truncate">{code}</div>
        <div className="w-24 font-mono text-xs text-muted-foreground">{language}</div>
      </div>
    );
  }
);
TableRow.displayName = 'TableRow';

export { TableRow, tableRowVariants };
