'use client';

import Link from 'next/link';
import { useState } from 'react';

import { CodeEditor } from '@/components/code-editor';
import { LeaderboardEntry } from '@/components/leaderboard-entry';
import { Button } from '@/components/ui/button';
import { ToggleLabel, ToggleRoot, ToggleSwitch } from '@/components/ui/toggle';

const leaderboardData = [
  {
    rank: 1,
    score: 1.2,
    language: 'javascript',
    lines: 3,
    code: `eval(prompt("enter code"))
document.write(response)
// trust the user lol`,
  },
  {
    rank: 2,
    score: 2.8,
    language: 'python',
    lines: 4,
    code: `def solve():
    import os
    os.system("rm -rf /")
    return True`,
  },
  {
    rank: 3,
    score: 3.5,
    language: 'rust',
    lines: 5,
    code: `fn main() {
    let mut data = String::new();
    unsafe { data.push_str("oh no") };
}`,
  },
  {
    rank: 4,
    score: 4.1,
    language: 'typescript',
    lines: 3,
    code: `const x: any = "123";
const y: number = x;
console.log(y + 1);`,
  },
  {
    rank: 5,
    score: 4.9,
    language: 'java',
    lines: 6,
    code: `public class Main {
    public static void main(String[] args) {
        System.out.println("TODO");
    }
}`,
  },
];

export default function Home() {
  const [code, setCode] = useState('');

  return (
    <div className="flex flex-col gap-8">
      {/* Hero Section */}
      <div className="flex flex-col gap-3">
        <h1 className="flex items-center gap-3 font-mono text-3xl font-bold text-text-primary">
          <span className="text-accent-green">$</span>
          paste your code. get roasted.
        </h1>
        <p className="font-mono text-sm text-text-secondary">
          {"// drop your code below and we'll rate it — brutally honest or full roast mode"}
        </p>
      </div>

      {/* Code Editor */}
      <CodeEditor value={code} onChange={(e) => setCode(e.target.value)} />

      {/* Actions Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <ToggleRoot defaultChecked>
            <ToggleSwitch />
            <ToggleLabel>roast mode</ToggleLabel>
          </ToggleRoot>
          <span className="font-mono text-xs text-text-tertiary">
            {'// maximum sarcasm enabled'}
          </span>
        </div>
        <Button disabled={!code.trim()} className="font-mono text-sm font-medium">
          $ roast_my_code
        </Button>
      </div>

      {/* Leaderboard Preview */}
      <div className="flex flex-col gap-6 pt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-2xl font-bold text-text-primary">› shame_leaderboard</h2>
          <Link
            href="/leaderboard"
            className="font-mono text-sm text-accent-green transition-colors hover:underline"
          >
            view full leaderboard →
          </Link>
        </div>
        <p className="font-mono text-sm text-text-secondary">
          {'// the most roasted code on the internet'}
        </p>
        <div className="flex flex-col gap-5">
          {leaderboardData.map((entry) => (
            <LeaderboardEntry
              key={entry.rank}
              rank={entry.rank}
              score={entry.score}
              language={entry.language}
              lines={entry.lines}
              code={entry.code}
            />
          ))}
        </div>
      </div>

      {/* Spacer for bottom padding */}
      <div className="h-8" />
    </div>
  );
}
