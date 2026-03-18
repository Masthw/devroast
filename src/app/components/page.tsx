import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CodeBlock } from '@/components/ui/code-block';
import { DiffLine } from '@/components/ui/diff-line';
import { ScoreRing } from '@/components/ui/score-ring';
import { TableRow } from '@/components/ui/table-row';
import { ToggleLabel, ToggleRoot, ToggleSwitch } from '@/components/ui/toggle';

export default function ComponentsPage() {
  const buttonVariants = [
    'default',
    'destructive',
    'outline',
    'secondary',
    'ghost',
    'link',
  ] as const;
  const buttonSizes = ['sm', 'default', 'lg', 'icon'] as const;
  const badgeVariants = ['critical', 'warning', 'good', 'verdict'] as const;

  const sampleCode = `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  return total;
}`;

  const leaderboardData = [
    {
      rank: 1,
      score: 9.2,
      code: 'function optimize(arr) { return arr.reduce((a,b) => a+b, 0); }',
      language: 'javascript',
    },
    {
      rank: 2,
      score: 8.7,
      code: 'const sum = (...nums) => nums.reduce((a,b) => a+b);',
      language: 'javascript',
    },
    { rank: 3, score: 7.1, code: 'function foo() { return arguments; }', language: 'javascript' },
  ];

  return (
    <div className="container mx-auto py-16 space-y-16">
      <section>
        <h1 className="text-3xl font-bold mb-8">Componentes UI</h1>
        <p className="text-muted-foreground mb-8">
          Página de demonstração dos componentes visuais genéricos.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6">Button</h2>
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-medium mb-4">Variantes</h3>
            <div className="flex flex-wrap gap-4">
              {buttonVariants.map((variant) => (
                <Button key={variant} variant={variant}>
                  {variant}
                </Button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Tamanhos</h3>
            <div className="flex flex-wrap items-center gap-4">
              {buttonSizes.map((size) => (
                <Button key={size} size={size}>
                  {size === 'icon' ? '🔸' : size}
                </Button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-4">Estados</h3>
            <div className="flex flex-wrap gap-4">
              <Button>Normal</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6">Toggle</h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <ToggleRoot defaultChecked>
              <ToggleSwitch />
              <ToggleLabel>roast mode</ToggleLabel>
            </ToggleRoot>
          </div>
          <div className="flex items-center gap-4">
            <ToggleRoot>
              <ToggleSwitch />
              <ToggleLabel>roast mode</ToggleLabel>
            </ToggleRoot>
          </div>
          <div className="flex items-center gap-4">
            <ToggleRoot defaultChecked>
              <ToggleSwitch />
            </ToggleRoot>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6">Badge</h2>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-4">
            {badgeVariants.map((variant) => (
              <Badge key={variant} variant={variant}>
                {variant}
              </Badge>
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            <Badge variant="critical" showDot={false}>
              critical
            </Badge>
            <Badge variant="warning" showDot={false}>
              warning
            </Badge>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6">Card</h2>
        <div className="max-w-lg">
          <Card>
            <CardHeader>
              <Badge variant="critical">critical</Badge>
            </CardHeader>
            <CardTitle>using var instead of const/let</CardTitle>
            <CardDescription>
              The var keyword is function-scoped rather than block-scoped, which can lead to
              unexpected behavior and bugs. Modern javascript uses const for immutable bindings and
              let for mutable ones.
            </CardDescription>
          </Card>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6">CodeBlock</h2>
        <div className="max-w-2xl">
          <CodeBlock code={sampleCode} language="javascript" />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6">DiffLine</h2>
        <div className="max-w-2xl border border-border rounded-md overflow-hidden">
          <DiffLine variant="removed" prefix="-">
            var total = 0;
          </DiffLine>
          <DiffLine variant="added" prefix="+">
            const total = 0;
          </DiffLine>
          <DiffLine variant="context" prefix=" ">
            for (let i = 0; i &lt; items.length; i++) {'{'}
          </DiffLine>
          <DiffLine variant="context" prefix=" ">
            {'}'}
          </DiffLine>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6">TableRow</h2>
        <div className="max-w-2xl border border-border rounded-md overflow-hidden">
          {leaderboardData.map((item) => (
            <TableRow
              key={item.rank}
              rank={item.rank}
              score={item.score}
              code={item.code}
              language={item.language}
            />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-6">ScoreRing</h2>
        <div className="flex flex-wrap gap-8 items-end">
          <ScoreRing score={3.5} maxScore={10} />
          <ScoreRing score={9.2} maxScore={10} />
          <ScoreRing score={5} maxScore={10} size="lg" />
        </div>
      </section>
    </div>
  );
}
