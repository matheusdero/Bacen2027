import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { kind: 'text'; value: string }
  | { kind: 'inline'; value: string }
  | { kind: 'block'; value: string };

/**
 * Divide texto contendo fórmulas LaTeX ($...$ e $$...$$) preservando valores
 * monetários como "R$ 200" ou "US$ 100" sem disparar modo matemático.
 */
function tokenizeMath(input: string): Segment[] {
  const segments: Segment[] = [];
  // Primeiro procura $$...$$ ou $...$ onde $ não vem logo após letra (R$, US$)
  // e não possui espaço logo após o delimitador de abertura.
  const pattern = /\$\$([\s\S]+?)\$\$|(?<![A-Za-z0-9\\])\$(?!\s)([^\n$]+?)(?<!\s)\$/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }
    if (match[1] !== undefined) {
      segments.push({ kind: 'block', value: match[1].trim() });
    } else if (match[2] !== undefined) {
      segments.push({ kind: 'inline', value: match[2].trim() });
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ kind: 'text', value: input.slice(lastIndex) });
  }

  return segments;
}

function renderInlineFormatting(text: string): React.ReactNode {
  const mdPattern =
    /\*\*([^*\n]+?)\*\*|(?<![A-Za-z0-9\\*])\*(?!\s)([^*\n]+?)(?<!\s)\*(?![A-Za-z0-9*])/g;
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let idx = 0;

  for (const m of text.matchAll(mdPattern)) {
    const pos = m.index ?? 0;
    if (pos > last) {
      nodes.push(text.slice(last, pos));
    }
    if (m[1] !== undefined) {
      nodes.push(<strong key={`b-${idx}`}>{m[1]}</strong>);
    } else if (m[2] !== undefined) {
      nodes.push(<em key={`i-${idx}`}>{m[2]}</em>);
    }
    idx++;
    last = pos + m[0].length;
  }

  if (last < text.length) {
    nodes.push(text.slice(last));
  }

  return nodes.length === 0 ? text : nodes;
}

/**
 * Trunca texto contendo fórmulas $...$ sem cortar ao meio uma expressão KaTeX.
 */
export function safeTruncateMath(text: string, maxLen = 124): string {
  if (text.length <= maxLen) return text;
  const mathPat = /\$\$[\s\S]+?\$\$|(?<![A-Za-z0-9\\])\$(?!\s)([^\n$]+?)(?<!\s)\$/g;
  let safeCut = maxLen;
  for (const m of text.matchAll(mathPat)) {
    const start = m.index ?? 0;
    const end = start + m[0].length;
    if (start < maxLen && end > maxLen) {
      // Se a fórmula fecha logo após maxLen, estende para preservá-la íntegra
      if (end <= maxLen + 45) {
        return text.length > end + 3 ? `${text.slice(0, end)}...` : text;
      }
      safeCut = Math.max(24, start);
      break;
    }
  }
  const trimmed = text.slice(0, safeCut).replace(/\s+\S*$/, '').trimEnd();
  return `${trimmed}...`;
}

export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  const segments = useMemo(() => tokenizeMath(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.kind === 'text') {
          return <React.Fragment key={idx}>{renderInlineFormatting(seg.value)}</React.Fragment>;
        }
        const isBlock = seg.kind === 'block';
        let html = '';
        try {
          html = katex.renderToString(seg.value, {
            displayMode: isBlock,
            throwOnError: false,
            strict: false
          });
        } catch {
          return <code key={idx}>{seg.value}</code>;
        }
        if (isBlock) {
          return (
            <span
              key={idx}
              className="math-block"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        return (
          <span
            key={idx}
            className="math-inline"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
};

interface FormulaBlockProps {
  latex: string;
  label?: string;
  note?: string;
}

export const FormulaBlock: React.FC<FormulaBlockProps> = ({ latex, label, note }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: true,
        throwOnError: false,
        strict: false
      });
    } catch {
      return '';
    }
  }, [latex]);

  return (
    <div className="formula-card">
      {label && <div className="formula-label">{label}</div>}
      {html ? (
        <div className="formula-render" dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <code>{latex}</code>
      )}
      {note && <div className="formula-note">{note}</div>}
    </div>
  );
};
