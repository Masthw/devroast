import Link from 'next/link';

export interface LeaderboardEntryProps {
  rank: number;
  score: number;
  language: string;
  lines: number;
  code: string;
  className?: string;
}

export function LeaderboardEntry({
  rank,
  score,
  language,
  lines,
  code,
  className,
}: LeaderboardEntryProps) {
  const codeLines = code.split('\n');
  const lineNumbers = Array.from({ length: lines }, (_, idx) => idx + 1);

  return (
    <Link href={`/results/${rank}`} className="block">
      <div
        className={`flex flex-col overflow-hidden rounded-md border border-border-primary bg-bg-page ${className}`}
      >
        {/* Meta Row */}
        <div className="flex h-12 items-center justify-between border-b border-border-primary px-5">
          <div className="flex items-center gap-4">
            <span className="font-mono text-sm font-bold text-accent-amber">#{rank}</span>
            <span className="font-mono text-xs text-text-tertiary">score:</span>
            <span className="font-mono text-sm font-bold text-accent-red">{score.toFixed(1)}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-text-secondary">{language}</span>
            <span className="font-mono text-xs text-text-tertiary">{lines} lines</span>
          </div>
        </div>

        {/* Code Block */}
        <div className="flex h-28 overflow-hidden bg-bg-input">
          {/* Line Numbers */}
          <div className="flex flex-col gap-1.5 border-r border-border-primary bg-bg-surface px-3 py-3.5 text-right">
            {lineNumbers.map((num) => (
              <span key={`ln-${num}`} className="font-mono text-xs text-text-tertiary">
                {num}
              </span>
            ))}
          </div>

          {/* Code Content */}
          <div className="flex flex-col gap-1.5 overflow-hidden p-3.5">
            <pre className="font-mono text-xs leading-tight text-text-primary whitespace-pre-wrap">
              {codeLines.join('\n')}
            </pre>
          </div>
        </div>
      </div>
    </Link>
  );
}
