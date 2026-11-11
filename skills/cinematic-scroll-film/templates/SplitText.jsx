/**
 * Titles that rise letter by letter from under a mask. Each WORD is its own mask, so a line that wraps
 * never shows the top of the next line. Arabic/Hebrew are split by word (their letters join).
 *   <SplitText as="h2" lines={['Every order,', 'scored.']} active={isActive} lang="en" step={14} />
 * CSS is in film.css (.st, .st-line, .st-w, .st-ch).
 */
import React from 'react';

export function SplitText({ lines, as: Tag = 'h1', className = '', active = true, lang = 'en', delay = 0, step = 16 }) {
  const arr = Array.isArray(lines) ? lines : [lines];
  const byWord = lang === 'ar' || lang === 'he' || lang === 'fa';
  let i = 0;
  return (
    <Tag className={`st ${active ? 'is-in' : ''} ${className}`} style={{ '--st-d': `${delay}ms`, '--st-s': `${step}ms` }} aria-label={arr.join(' ')}>
      {arr.map((line, li) => (
        <span className="st-line" key={li} aria-hidden="true">
          {line.split(/\s+/).filter(Boolean).map((word, wi, words) => (
            <React.Fragment key={wi}>
              <span className="st-w">
                {byWord
                  ? <span className="st-ch" style={{ '--i': i++ }}>{word}</span>
                  : Array.from(word).map((ch, ci) => <span key={ci} className="st-ch" style={{ '--i': i++ }}>{ch}</span>)}
              </span>
              {wi < words.length - 1 && ' '}
            </React.Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}
