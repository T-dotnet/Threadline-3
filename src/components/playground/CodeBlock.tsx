import React, { useState, useCallback } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '../../lib/utils';

// Token-based TSX syntax highlighter — no external deps, runs in the browser
function tokenize(raw: string): Array<{ type: string; value: string }> {
  const tokens: Array<{ type: string; value: string }> = [];
  let i = 0;
  const src = raw;

  while (i < src.length) {
    // Single-line comment
    if (src[i] === '/' && src[i + 1] === '/') {
      let j = i + 2;
      while (j < src.length && src[j] !== '\n') j++;
      tokens.push({ type: 'comment', value: src.slice(i, j) });
      i = j;
      continue;
    }

    // Multi-line comment
    if (src[i] === '/' && src[i + 1] === '*') {
      let j = i + 2;
      while (j < src.length && !(src[j] === '*' && src[j + 1] === '/')) j++;
      j += 2;
      tokens.push({ type: 'comment', value: src.slice(i, j) });
      i = j;
      continue;
    }

    // Template literal
    if (src[i] === '`') {
      let j = i + 1;
      while (j < src.length && src[j] !== '`') {
        if (src[j] === '\\') j++;
        j++;
      }
      j++;
      tokens.push({ type: 'template', value: src.slice(i, j) });
      i = j;
      continue;
    }

    // String (double quote)
    if (src[i] === '"') {
      let j = i + 1;
      while (j < src.length && src[j] !== '"') {
        if (src[j] === '\\') j++;
        j++;
      }
      j++;
      tokens.push({ type: 'string', value: src.slice(i, j) });
      i = j;
      continue;
    }

    // String (single quote)
    if (src[i] === "'") {
      let j = i + 1;
      while (j < src.length && src[j] !== "'") {
        if (src[j] === '\\') j++;
        j++;
      }
      j++;
      tokens.push({ type: 'string', value: src.slice(i, j) });
      i = j;
      continue;
    }

    // Keyword / identifier / boolean
    if (/[a-zA-Z_$]/.test(src[i])) {
      let j = i + 1;
      while (j < src.length && /[\w$]/.test(src[j])) j++;
      const word = src.slice(i, j);
      const KW = new Set([
        'import','export','from','default','as','const','let','var',
        'function','return','class','extends','implements','new','typeof',
        'keyof','interface','type','enum','namespace','declare','abstract',
        'if','else','for','while','do','switch','case','break','continue',
        'async','await','try','catch','finally','throw','in','of',
        'React','ReactNode','ReactElement',
      ]);
      const BOOL = new Set(['true','false','null','undefined','void','never','any','unknown','string','number','boolean']);
      if (KW.has(word)) tokens.push({ type: 'keyword', value: word });
      else if (BOOL.has(word)) tokens.push({ type: 'boolean', value: word });
      else if (/^[A-Z]/.test(word)) tokens.push({ type: 'component', value: word });
      else tokens.push({ type: 'ident', value: word });
      i = j;
      continue;
    }

    // Number
    if (/[0-9]/.test(src[i])) {
      let j = i + 1;
      while (j < src.length && /[\d._]/.test(src[j])) j++;
      tokens.push({ type: 'number', value: src.slice(i, j) });
      i = j;
      continue;
    }

    // Punctuation / whitespace / other
    tokens.push({ type: 'other', value: src[i] });
    i++;
  }

  return tokens;
}

const TOKEN_COLORS: Record<string, string> = {
  comment:   '#6b7280',
  string:    '#16a34a',
  template:  '#0d9488',
  keyword:   '#7c3aed',
  boolean:   '#db2777',
  component: '#0369a1',
  number:    '#d97706',
  ident:     '#0f172a',
  other:     '#374151',
};

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderHighlighted(code: string): string {
  return tokenize(code)
    .map(({ type, value }) => {
      const color = TOKEN_COLORS[type] ?? TOKEN_COLORS.other;
      const bold = type === 'keyword' ? 'font-weight:600;' : '';
      return `<span style="color:${color};${bold}">${esc(value)}</span>`;
    })
    .join('');
}

interface CodeBlockProps {
  code: string;
  label?: string;
  maxHeight?: number | string;
  className?: string;
}

export function CodeBlock({ code, label, maxHeight = 480, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: select all text
    }
  }, [code]);

  const html = renderHighlighted(code);

  return (
    <div className={cn('relative group rounded-xl border border-divider bg-[#f8f9fb] overflow-hidden', className)}>
      {label && (
        <div className="px-4 py-2 border-b border-divider bg-white/50 flex items-center justify-between">
          <span className="text-[11px] font-mono font-medium text-text-secondary uppercase tracking-widest">{label}</span>
        </div>
      )}

      <button
        onClick={handleCopy}
        className={cn(
          'absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all',
          label ? 'top-11' : 'top-3',
          copied
            ? 'bg-success-light text-success border border-success/20'
            : 'bg-white border border-divider text-text-secondary opacity-0 group-hover:opacity-100 hover:text-text-primary shadow-sm'
        )}
        title="Copy to clipboard"
      >
        {copied ? <Check size={12} strokeWidth={3} /> : <Copy size={12} />}
        {copied ? 'Copied!' : 'Copy'}
      </button>

      <div
        className="overflow-auto p-5"
        style={{ maxHeight }}
      >
        <pre
          className="text-[13px] leading-[1.7] font-mono whitespace-pre"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}
