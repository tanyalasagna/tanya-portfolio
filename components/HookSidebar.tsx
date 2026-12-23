'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import PixelNumber from './PixelNumber';

const CORNER = 6;
const DASH = 'repeating-linear-gradient(to top, transparent 0 2px, currentColor 2px 4px)';
const SOLID = 'linear-gradient(currentColor, currentColor)';


// "Extras" has no page yet: it is not a link, and a "Coming soon" tooltip shows on hover (or tap, or keyboard focus)
const navItems: { label: string; href: string; matches: (p: string) => boolean; soon?: boolean }[] = [
  { label: 'Work',   href: '/',        matches: (p: string) => p === '/' || p.startsWith('/work') },
  { label: 'Extras', href: '#extras',  matches: () => false, soon: true },
  { label: 'Info',  href: '/about',   matches: (p: string) => p.startsWith('/about') },
];

function Rail({
  from = 0,
  y,
  visible,
  color,
  solid = false,
}: {
  from?: number;
  y: number | null;
  visible: boolean;
  color: string;
  // The line for the page you are on is solid; the one that follows the pointer is dotted
  solid?: boolean;
}) {
  const reduced = useReducedMotion();
  const travel = reduced
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 420, damping: 34, mass: 0.7 };

  return (
    <motion.span
      aria-hidden
      initial={false}
      style={{ color }}
      animate={{ opacity: visible && y !== null ? 1 : 0 }}
      transition={reduced ? { duration: 0 } : { duration: 0.18 }}
      className="pointer-events-none absolute inset-0"
    >
      <motion.span
        initial={false}
        animate={{ top: from, height: Math.max(0, (y ?? 0) - CORNER - from) }}
        transition={travel}
        style={{ backgroundImage: solid ? SOLID : DASH }}
        className="absolute left-0.5 w-px"
      />
      <motion.svg
        initial={false}
        animate={{ top: (y ?? 0) - CORNER }}
        transition={travel}
        width="12"
        height="7"
        viewBox="0 0 12 7"
        fill="none"
        className="absolute left-0.5"
      >
        <path d="M0.5 0a6 6 0 0 0 6 6H12" stroke="currentColor" strokeWidth="1" strokeDasharray={solid ? undefined : '2 2'} />
      </motion.svg>
    </motion.span>
  );
}

// `plain` is the phone menu: every item in the dark text colour, with only the current page bold
export default function HookSidebar({ plain = false }: { plain?: boolean }) {
  const pathname = usePathname();
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const [centers, setCenters] = useState<number[]>([]);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [pointerInside, setPointerInside] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const [tipOpen, setTipOpen] = useState(false);
  const tipTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // On a phone there is no hover, so a tap shows the tooltip for a moment
  const tapTip = () => {
    setTipOpen(true);
    if (tipTimer.current) clearTimeout(tipTimer.current);
    tipTimer.current = setTimeout(() => setTipOpen(false), 1600);
  };

  const activeIndex = navItems.findIndex((item) => item.matches(pathname));

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () =>
      setCenters(itemRefs.current.map((el) => (el ? el.offsetTop + el.offsetHeight / 2 : 0)));
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  const activeY = activeIndex < 0 ? null : (centers[activeIndex] ?? null);
  const hoverY  = hoverIndex === null ? null : (centers[hoverIndex] ?? null);

  const hoverVisible = (pointerInside || focusInside) && hoverIndex !== activeIndex;
  // Hovering an item above the current page: the dotted line runs the whole way down from the top to that item,
  // and the solid line of the current page only carries on from there. Hovering one below: the dotted line continues on from the solid one.
  const hoverAbove = hoverVisible && activeY !== null && hoverY !== null && hoverY < activeY;
  const hoverFrom = hoverAbove ? 0 : (activeY ?? 0);
  const activeFrom = hoverAbove && hoverY !== null ? hoverY : 0;

  return (
    <nav aria-label="Navigation" className="flex flex-col">
      <span className="text-[15px]" style={{
        color: 'var(--text)',
        fontFamily: 'var(--font-dm-sans)',
        fontStyle: 'italic',
        fontWeight: 400,
        letterSpacing: '0.03em',
        paddingBottom: '8px',
        paddingLeft: '2px',
      }}>
        Navigation
      </span>

      <div
        ref={listRef}
        className="relative flex flex-col"
      >
        <Rail
          from={hoverFrom}
          y={hoverY}
          visible={hoverVisible}
          color="var(--text-muted)"
        />
        <Rail
          from={activeFrom}
          y={activeY}
          visible={activeY !== null}
          color="var(--text)"
          solid
        />

        {navItems.map((item, index) => {
          const isActive = index === activeIndex;
          if (item.soon) {
            return (
              <div
                key={item.href}
                ref={(el) => { itemRefs.current[index] = el; }}
                tabIndex={0}
                role="link"
                aria-disabled="true"
                onFocus={() => { setHoverIndex(index); setFocusInside(true); setTipOpen(true); }}
                onBlur={() => { setFocusInside(false); setTipOpen(false); }}
                onClick={tapTip}
                className="text-[15px]"
                style={{
                  color: plain ? 'var(--text)' : 'var(--text-muted)',
                  fontFamily: 'var(--font-dm-sans)',
                  fontWeight: 400,
                  display: 'block',
                  paddingLeft: '30px',
                  paddingTop: '5px',
                  paddingBottom: '5px',
                  pointerEvents: 'none',
                  outline: 'none',
                }}
              >
                <span
                  onMouseEnter={() => { setHoverIndex(index); setPointerInside(true); setTipOpen(true); }}
                  onMouseLeave={() => { setPointerInside(false); setTipOpen(false); }}
                  style={{ display: 'inline-flex', alignItems: 'center', pointerEvents: 'auto', cursor: 'default', padding: '2px 0', margin: '-2px 0', position: 'relative' }}
                >
                  <span style={{ position: 'relative' }}>{item.label}</span>
                  {/* No box: the pixel circle used for the numbered bullets, with a dash inside, then the words */}
                  <span
                    role="tooltip"
                    style={{
                      position: 'absolute', left: '100%', top: '50%', marginLeft: '14px', whiteSpace: 'nowrap',
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      color: 'var(--text)', fontFamily: 'var(--font-dm-sans)', fontSize: '15px', fontWeight: 400, fontStyle: 'normal', lineHeight: 1,
                      opacity: tipOpen ? 1 : 0, filter: tipOpen ? 'blur(0px)' : 'blur(6px)',
                      transform: `translateY(calc(-50% + ${tipOpen ? 0 : 6}px))`,
                      transition: 'opacity 300ms ease, filter 300ms ease, transform 300ms ease', pointerEvents: 'none', zIndex: 30,
                    }}
                  >
                    {/* The website's lighter grey, as in the bio: the muted colour at 80% */}
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', opacity: 0.8 }}>
                      <PixelNumber n="-" size={14} fill="var(--text-muted)" />
                      Coming soon
                    </span>
                  </span>
                </span>
              </div>
            );
          }
          return (
            <Link
              key={item.href}
              href={item.href}
              ref={(el) => { itemRefs.current[index] = el; }}
              aria-current={isActive ? 'page' : undefined}
              data-cuelume-navigate=""
              data-cuelume-emphasis="subtle"
              onFocus={() => { setHoverIndex(index); setFocusInside(true); }}
              onBlur={() => setFocusInside(false)}
              className="text-[15px]"
              style={{
                color: isActive || plain ? 'var(--text)' : 'var(--text-muted)',
                fontFamily: 'var(--font-dm-sans)',
                fontWeight: isActive ? 700 : 400,
                transition: 'color 180ms ease',
                display: 'block',
                paddingLeft: '30px',
                paddingTop: '5px',
                paddingBottom: '5px',
                pointerEvents: 'none',
              }}
            >
              <span
                onMouseEnter={() => { setHoverIndex(index); setPointerInside(true); }}
                onMouseLeave={() => setPointerInside(false)}
                className={plain ? undefined : 'hover:font-bold'}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  pointerEvents: 'auto',
                  cursor: 'pointer',
                  padding: '2px 0',
                  margin: '-2px 0',
                  position: 'relative',
                }}
              >
                <span style={{ position: 'relative' }}>{item.label}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
