'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

// "Contact" on desktop, laid out like the Navigation list: a dotted line runs down the left with a dotted hook
// out to each link (Copy email, LinkedIn and View CV). Hovering a link turns its hook, and the line down to it, solid.

const CORNER = 6;
const DASH = 'repeating-linear-gradient(to top, transparent 0 2px, currentColor 2px 4px)';
const SOLID = 'linear-gradient(currentColor, currentColor)';
const EMAIL = 'tanyabsingh25@gmail.com';
const CV = '/Tanya_Singh_Resume.pdf'; // public/Tanya_Singh_Resume.pdf, the same file the CV page shows

function Hook({ y, solid }: { y: number; solid: boolean }) {
  return (
    <svg
      aria-hidden
      width="12"
      height="7"
      viewBox="0 0 12 7"
      fill="none"
      className="absolute left-0.5"
      style={{ top: y - CORNER }}
    >
      <path d="M0.5 0a6 6 0 0 0 6 6H12" stroke="currentColor" strokeWidth="1" strokeDasharray={solid ? undefined : '2 2'} />
    </svg>
  );
}

// `plain` is the phone menu: every link in the dark text colour, like the Navigation list there
export default function SayHiHooks({ plain = false }: { plain?: boolean }) {
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const [centers, setCenters] = useState<number[]>([]);
  const [hover, setHover] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => setCenters(itemRefs.current.map(el => (el ? el.offsetTop + el.offsetHeight / 2 : 0)));
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  const itemStyle = (i: number): React.CSSProperties => ({
    color: plain || hover === i ? 'var(--text)' : 'var(--text-muted)',
    fontFamily: 'var(--font-dm-sans)',
    fontWeight: 400,
    fontSize: '15px',
    transition: 'color 180ms ease',
    background: 'none',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
    textAlign: 'left',
  });

  const rowStyle: React.CSSProperties = { paddingLeft: '30px', paddingTop: '5px', paddingBottom: '5px' };

  const hoverHandlers = (i: number) => ({
    onMouseEnter: () => setHover(i),
    onMouseLeave: () => setHover(null),
    // Keyboard focus lights the hook too, but not the focus a click leaves behind (e.g. coming back from the LinkedIn tab)
    onFocus: (e: React.FocusEvent<HTMLElement>) => { if (e.currentTarget.matches(':focus-visible')) setHover(i); },
    onBlur: () => setHover(null),
  });

  const last = centers[centers.length - 1];
  const hoverY = hover === null ? null : centers[hover];

  return (
    <div className="flex flex-col">
      <span style={{ color: 'var(--text)', fontFamily: 'var(--font-dm-sans)', fontStyle: 'italic', fontWeight: 400, fontSize: '15px', letterSpacing: '0.03em', paddingBottom: '8px', paddingLeft: '2px' }}>
        Contact
      </span>

      <div ref={listRef} className="relative flex flex-col">
        {centers.length > 0 && (
          <>
            {/* Dotted: the line down to the last link, and a hook to each */}
            <span aria-hidden className="pointer-events-none absolute inset-0" style={{ color: 'var(--text-muted)' }}>
              <span className="absolute left-0.5 w-px" style={{ top: 0, height: Math.max(0, last - CORNER), backgroundImage: DASH }} />
              {centers.map((y, i) => <Hook key={i} y={y} solid={false} />)}
            </span>
            {/* Solid, over the dotted: the line and hook of the hovered link */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ color: 'var(--text)', opacity: hoverY === null || hoverY === undefined ? 0 : 1, transition: 'opacity 180ms ease' }}
            >
              {hoverY != null && (
                <>
                  <span className="absolute left-0.5 w-px" style={{ top: 0, height: Math.max(0, hoverY - CORNER), backgroundImage: SOLID }} />
                  <Hook y={hoverY} solid />
                </>
              )}
            </span>
          </>
        )}

        <div ref={el => { itemRefs.current[0] = el; }} style={rowStyle}>
          <button onClick={handleCopy} data-cuelume-tap="" data-cuelume-emphasis="subtle" style={itemStyle(0)} {...hoverHandlers(0)}>
            {copied ? 'Copied :)' : 'Copy email'}
          </button>
        </div>
        <div ref={el => { itemRefs.current[1] = el; }} style={rowStyle}>
          <a
            href="https://www.linkedin.com/in/tanya-singh-ux/"
            target="_blank"
            rel="noopener noreferrer"
            data-cuelume-tap=""
            data-cuelume-emphasis="subtle"
            style={itemStyle(1)}
            {...hoverHandlers(1)}
          >
            LinkedIn
            <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden style={{ display: 'inline', verticalAlign: 'middle', position: 'relative', top: '-1px', marginLeft: '2px' }} />
          </a>
        </div>
        <div ref={el => { itemRefs.current[2] = el; }} style={rowStyle}>
          <a
            href={CV}
            target="_blank"
            rel="noopener noreferrer"
            data-cuelume-tap=""
            data-cuelume-emphasis="subtle"
            style={itemStyle(2)}
            {...hoverHandlers(2)}
          >
            View CV
            <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden style={{ display: 'inline', verticalAlign: 'middle', position: 'relative', top: '-1px', marginLeft: '2px' }} />
          </a>
        </div>
      </div>
    </div>
  );
}
