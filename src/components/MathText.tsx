import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders prose with inline bold (**...**), inline math ($...$), and block math ($$...$$)
 * via KaTeX. Uses safe React text nodes for all non-math content.
 */
function renderMathSegments(input: string, keyPrefix: string): React.ReactNode[] {
  const tokens: { type: 'text' | 'inline' | 'block'; value: string }[] = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: input.slice(lastIndex, match.index) });
    }
    if (match[1] !== undefined) {
      tokens.push({ type: 'block', value: match[1] });
    } else if (match[2] !== undefined) {
      tokens.push({ type: 'inline', value: match[2] });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', value: input.slice(lastIndex) });
  }

  return tokens.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (part.type === 'text') {
      return <React.Fragment key={key}>{part.value}</React.Fragment>;
    }
    try {
      const html = katex.renderToString(part.value, {
        displayMode: part.type === 'block',
        throwOnError: false,
        strict: 'ignore',
      });
      if (part.type === 'block') {
        return (
          <span
            key={key}
            className="block my-1"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }
      return <span key={key} dangerouslySetInnerHTML={{ __html: html }} />;
    } catch {
      return <span key={key}>{part.value}</span>;
    }
  });
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const nodes = React.useMemo(() => {
    const result: React.ReactNode[] = [];
    const boldRegex = /\*\*([^*]+?)\*\*/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let chunkIdx = 0;

    while ((match = boldRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        result.push(
          <React.Fragment key={`t-${chunkIdx}`}>
            {renderMathSegments(text.slice(lastIndex, match.index), `t-${chunkIdx}`)}
          </React.Fragment>
        );
        chunkIdx++;
      }
      result.push(
        <strong key={`b-${chunkIdx}`} className="font-semibold text-slate-900">
          {renderMathSegments(match[1], `b-${chunkIdx}`)}
        </strong>
      );
      chunkIdx++;
      lastIndex = boldRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      result.push(
        <React.Fragment key={`t-${chunkIdx}`}>
          {renderMathSegments(text.slice(lastIndex), `t-${chunkIdx}`)}
        </React.Fragment>
      );
    }
    return result;
  }, [text]);

  return <span className={className}>{nodes}</span>;
};
