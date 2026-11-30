'use client';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const linkStyle = {
  fontFamily: 'var(--font-dm-sans)',
  fontWeight: 400,
  color: 'var(--text-muted)',
  opacity: 0.8,
};

const externalIcon = <ArrowUpRight size={12} strokeWidth={1.75} style={{ display: 'inline', verticalAlign: 'middle', position: 'relative', top: '-1px', marginLeft: '2px' }} aria-hidden />;

const sparkleIcon = (
  <span
    aria-hidden
    style={{
      display: 'inline-block', width: 16, height: 16, flexShrink: 0,
      backgroundColor: 'var(--text-muted)', opacity: 0.6, // the same size and grey as the sparkle between "2026" and "View colophon"
      WebkitMaskImage: 'url("/images/Chunky Black Pixel Sparkle Icon (1).png")',
      maskImage: 'url("/images/Chunky Black Pixel Sparkle Icon (1).png")',
      WebkitMaskSize: 'contain', maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center', maskPosition: 'center',
    }}
  />
);

const baseCls = 'text-[var(--accent)] transition-colors duration-150';

// Both links have the same emphasis as the "more" link in the bio: normal weight and the bio's grey, underlined. `dark` (the phone menu) uses the full dark text colour instead.
export default function ContactLinks({ sizeCls = 'text-[18px]', stacked = false, dark = false, alignStart = false }: { sizeCls?: string; stacked?: boolean; dark?: boolean; alignStart?: boolean }) {
  const [copied, setCopied] = useState(false);

  const underlineCls = 'underline decoration-[1.5px] decoration-current hover:no-underline';
  const style = dark ? { ...linkStyle, color: 'var(--text)', opacity: 1 } : linkStyle;
  const handleCopy = () => {
    navigator.clipboard.writeText('tanyabsingh25@gmail.com').then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <span
      className={stacked ? `inline-flex flex-col self-start ${alignStart ? 'items-start' : 'items-end'}` : 'inline-flex items-center self-start'}
      style={{ gap: stacked ? '6px' : '5px' }}
    >
      <button
        onClick={handleCopy}
        className={`${sizeCls} underline-offset-[4px] cursor-pointer px-[2px] -mx-[2px] rounded-[2px] ${baseCls} ${copied ? '' : underlineCls}`}
        style={style}
        data-cuelume-tap=""
        data-cuelume-emphasis="subtle"
      >
        {copied ? <span style={{ color: 'var(--ink)' }}>Copied :)</span> : 'Copy email'}
      </button>
      {!stacked && sparkleIcon}
      <a
        href="https://www.linkedin.com/in/tanya-singh2735/"
        target="_blank"
        rel="noopener noreferrer"
        className={`${sizeCls} underline-offset-[4px] ${underlineCls} px-[2px] -mx-[2px] rounded-[2px] ${baseCls}`}
        style={style}
        data-cuelume-tap=""
        data-cuelume-emphasis="subtle"
      >
        LinkedIn{externalIcon}
      </a>
    </span>
  );
}
