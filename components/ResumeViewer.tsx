'use client';
import { useEffect, useRef, useState } from 'react';

// A letter-size page is 816 CSS px wide at 100%
const PAGE_PX = 816;

type Link = { href: string; label: string; left: number; top: number; width: number; height: number };

// The resume page, at full size or the width of the column, whichever is smaller (so a phone doesn't scroll sideways).
// The page is an image of the PDF, so it looks the same in every browser; its printed links stay clickable on top of it.
export default function ResumeViewer({ src, alt, links = [] }: { src: string; alt: string; pages?: number; links?: Link[] }) {
  const [colWidth, setColWidth] = useState(0);
  const colRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = colRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setColWidth(el.clientWidth));
    ro.observe(el);
    setColWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const width = colWidth ? Math.min(PAGE_PX, colWidth) : PAGE_PX;

  return (
    <div className="mt-6 relative">
      {/* The column the page fits to. The page is centred when it is narrower than the column. */}
      <div ref={colRef}>
        <div className="relative mx-auto min-[100rem]:ml-0" style={{ width: `${width}px`, maxWidth: '100%' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} style={{ display: 'block', width: '100%', height: 'auto' }} />
          {/* The border is dashed, like the lines after Experience, Projects, Education and Skills on the resume. It sits inside the page edge */}
          <div aria-hidden className="absolute inset-0 pointer-events-none" style={{ border: '1px dashed color-mix(in srgb, var(--text) 38%, transparent)' }} />
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={l.label}
              className="absolute"
              style={{ left: `${l.left}%`, top: `${l.top}%`, width: `${l.width}%`, height: `${l.height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
