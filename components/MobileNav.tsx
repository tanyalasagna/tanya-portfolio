'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { play } from 'cuelume';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

import SayHiHooks from './SayHiHooks';
import HookSidebar from './HookSidebar';
import { pixelNotchClip, PixelEdgeLine } from './PixelEdge';

const wordmarkLetters: { ch: string; set: 'ss01' | 'ss02' }[] = [
  { ch: 'T', set: 'ss02' },
  { ch: 'a', set: 'ss01' },
  { ch: 'n', set: 'ss02' },
  { ch: 'y', set: 'ss01' },
  { ch: 'a', set: 'ss02' },
  { ch: ' ', set: 'ss01' },
  { ch: 'S', set: 'ss02' },
  { ch: 'i', set: 'ss01' },
  { ch: 'n', set: 'ss02' },
  { ch: 'g', set: 'ss01' },
  { ch: 'h', set: 'ss02' },
];

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [nameHovered, setNameHovered] = useState(false);
  const [barHidden, setBarHidden] = useState(false);
  const pathname = usePathname();
  // Close menu on route change
  useEffect(() => { setIsOpen(false); }, [pathname]);

  // On case study pages the top bar slides away while scrolling down and returns on a small scroll up
  useEffect(() => {
    setBarHidden(false);
    if (!pathname.startsWith('/work/')) return;
    let last = Math.max(0, window.scrollY);
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const d = y - last;
      if (y < 80) { setBarHidden(false); last = y; return; }
      if (d > 8) { setBarHidden(true); last = y; }
      else if (d < -8) { setBarHidden(false); last = y; }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  // Prevent body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      {/* Top bar */}
      <div
        className="lg:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 h-14"
        style={{ background: 'var(--bg)', clipPath: pixelNotchClip('bottom'), transform: barHidden && !isOpen ? 'translateY(-100%)' : 'none', transition: 'transform 260ms ease-out' }}
      >
        <PixelEdgeLine edge="bottom" />
        <Link
          href="/"
          className="text-[30px] sm:text-[32px]"
          style={{ color: 'var(--text)', fontFamily: "'Dreamer TM', serif", fontFeatureSettings: '"ss01"', letterSpacing: nameHovered ? '0.0385em' : '0.045em', paddingTop: '4px' }}
          onMouseEnter={() => { setNameHovered(true); play('select', { theme: 'bubble', emphasis: 'subtle' }); }}
          onMouseLeave={() => setNameHovered(false)}
        >
          {wordmarkLetters.map((l, i) => (
            <span key={i} style={{ fontFeatureSettings: nameHovered ? `"${l.set}"` : '"ss01"' }}>{l.ch}</span>
          ))}
        </Link>
        <button
          onClick={() => setIsOpen((v) => !v)}
          className="flex items-center justify-center"
          style={{ color: 'var(--text)', width: '28px', height: '28px', cursor: 'pointer' }}
          aria-label="Toggle menu"
          {...(isOpen ? { 'data-cuelume-close': '', 'data-cuelume-emphasis': 'subtle' } : { 'data-cuelume-open': '', 'data-cuelume-emphasis': 'subtle' })}
        >
          {isOpen ? (
            <X size={20} strokeWidth={1.5} aria-hidden />
          ) : (
            <Menu size={22} strokeWidth={1.5} aria-hidden />
          )}
        </button>
      </div>

      {/* Blur backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lg:hidden fixed inset-0 z-[39]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Dropdown menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed top-0 left-0 right-0 z-40 flex flex-col px-4 pt-20 pb-10"
            style={{ background: 'var(--bg)', height: 'fit-content', clipPath: pixelNotchClip('bottom') }}
          >
            <PixelEdgeLine edge="bottom" />

            {/* Navigation and Contact side by side */}
            <div className="grid grid-cols-2 gap-x-4 items-start">
              <HookSidebar plain />
              <SayHiHooks plain />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
