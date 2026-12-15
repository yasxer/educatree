import { Fragment, type ReactNode } from 'react';

/**
 * Light inline markup for translated strings:
 * *text* → accent italic, **text** → bold, \n → line break.
 */
export function rich(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\n)/g).map((part, i) => {
    if (part === '\n') return <br key={i} />;
    if (part.startsWith('**')) return <b key={i}>{part.slice(2, -2)}</b>;
    if (part.startsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}
