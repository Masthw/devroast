import { forwardRef, type TextareaHTMLAttributes } from 'react';

export interface CodeEditorProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  lineCount?: number;
}

const CodeEditor = forwardRef<HTMLTextAreaElement, CodeEditorProps>(
  ({ className, lineCount = 20, value, ...props }, ref) => {
    const textValue = String(value ?? '');
    const codeLines = textValue.split('\n');
    const nonEmptyLines = codeLines.filter((line) => line.trim()).length;
    const actualLineCount = Math.max(nonEmptyLines, lineCount);
    const lineNumbers = Array.from({ length: actualLineCount }, (_, idx) => idx + 1);

    return (
      <div className="flex h-80 w-full flex-col overflow-hidden rounded-md border border-border-primary bg-bg-input">
        <div className="flex h-10 w-full items-center border-b border-border-primary px-4">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-accent-red" />
            <span className="h-3 w-3 rounded-full bg-accent-amber" />
            <span className="h-3 w-3 rounded-full bg-accent-green" />
          </div>
        </div>
        <div className="flex flex-1 overflow-hidden">
          <div className="flex flex-col gap-1.5 border-r border-border-primary bg-bg-surface px-4 py-3.5 text-right">
            {lineNumbers.map((num) => (
              <span key={num} className="font-mono text-xs text-text-tertiary">
                {num}
              </span>
            ))}
          </div>
          <textarea
            ref={ref}
            value={value}
            className="flex-1 resize-none bg-bg-input p-3.5 font-mono text-xs leading-tight text-text-primary outline-none placeholder:text-text-tertiary"
            placeholder="// paste your code here..."
            spellCheck={false}
            {...props}
          />
        </div>
      </div>
    );
  }
);
CodeEditor.displayName = 'CodeEditor';

export { CodeEditor };
