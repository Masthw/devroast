import { codeToHtml } from 'shiki';

export interface CodeBlockProps {
  code: string;
  language?: string;
}

export async function CodeBlock({ code, language = 'javascript' }: CodeBlockProps) {
  const html = await codeToHtml(code, {
    lang: language,
    theme: 'vesper',
  });

  return (
    <div
      className="w-full rounded-md border border-border overflow-hidden"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
