import { forwardRef, type HTMLAttributes } from 'react';

import { tv, type VariantProps } from 'tailwind-variants';

const scoreRingVariants = tv({
  base: 'relative flex items-center justify-center',
  variants: {
    size: {
      default: 'w-44 h-44',
      lg: 'w-60 h-60',
    },
  },
  defaultVariants: {
    size: 'default',
  },
});

export interface ScoreRingProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'>,
    VariantProps<typeof scoreRingVariants> {
  score: number;
  maxScore?: number;
}

const ScoreRing = forwardRef<HTMLDivElement, ScoreRingProps>(
  ({ className, size, score, maxScore = 10, ...props }, ref) => {
    const percentage = (score / maxScore) * 100;
    const rotation = (percentage / 100) * 360;

    return (
      <div className={scoreRingVariants({ size, className })} ref={ref} {...props}>
        <svg
          className="absolute w-full h-full -rotate-90"
          viewBox="0 0 180 180"
          aria-label={`Score: ${score} out of ${maxScore}`}
          role="img"
        >
          <circle cx="90" cy="90" r="86" fill="none" stroke="var(--color-border)" strokeWidth="4" />
          <circle
            cx="90"
            cy="90"
            r="86"
            fill="none"
            stroke="url(#scoreGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`${(percentage / 100) * 540} 540`}
            style={{
              transformOrigin: 'center',
              transform: `rotate(${-90 + rotation * 0.25}deg)`,
            }}
          />
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-accent-green)" />
              <stop offset="35%" stopColor="var(--color-accent-amber)" />
              <stop offset="100%" stopColor="var(--color-accent-red)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="flex flex-col items-center justify-center">
          <span className="font-mono text-5xl font-bold text-foreground">{score}</span>
          <span className="font-mono text-base text-muted-foreground">/{maxScore}</span>
        </div>
      </div>
    );
  }
);
ScoreRing.displayName = 'ScoreRing';

export { ScoreRing, scoreRingVariants };
