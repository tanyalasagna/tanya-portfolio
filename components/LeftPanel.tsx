'use client';
import Link from 'next/link';
import LiveClock from './LiveClock';
import ContactLinks from './ContactLinks';
import HookSidebar from './HookSidebar';
import CaseStudyNav from './CaseStudyNav';
import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { play } from 'cuelume';
import SoundToggle from './SoundToggle';
import { gsap } from 'gsap';
import PixelNumber from './PixelNumber';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronUp } from 'lucide-react';
import { siftNavSections } from './SiftCaseStudyContent';
import { frogslayerNavSections } from './FrogslayerCaseStudyContent';
import { loopyloopNavSections } from './LoopyloopCaseStudyContent';
import { ebookNavSections } from './EbookCaseStudyContent';
import CaseStudyCarousel from './CaseStudyCarousel';
import BackToWork from './BackToWork';
import { projects } from '@/data/projects';

const externalIcon = <ArrowUpRight size={12} strokeWidth={1.75} style={{ display: 'inline', verticalAlign: 'middle', position: 'relative', top: '-1px', marginLeft: '2px' }} aria-hidden />;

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

const colophonLines = [
  { before: 'Type set in ', links: [{ label: 'Dreamer TM', href: 'https://typemania.eu/products/dreamer-tm' }, { label: 'IBM Plex Sans', href: 'https://fonts.google.com/specimen/IBM+Plex+Sans?categoryFilters=Sans+Serif:%2FSans%2FNeo+Grotesque&preview.script=Latn&query=ibm+plex+sans' }], join: ' and ' },
  { before: 'Sounds via ', links: [{ label: 'Cuelume', href: 'https://cuelume.dev/' }] },
  { before: 'Hosted on ', links: [{ label: 'Vercel', href: 'https://vercel.com/' }] },
  { before: 'Source on ', links: [{ label: 'Github', href: 'https://github.com/tanyalasagna/tanya-portfolio' }] },
  { before: 'Coded with ', links: [{ label: 'Claude', href: 'https://claude.ai/code' }] },
];

// Where the bottom edge of the first thumbnail on the home page sits (in px from the top of the window), worked out from the grid's layout in
// StaggeredGrid: one column up to 1279px wide, two columns from there. It uses the first project in the list, so a new first case study is followed automatically.
function firstThumbnailBottom(): number | null {
  const [w, h] = (projects[0]?.thumbnailAspect ?? '4/3').split('/').map(Number);
  if (!w || !h) return null;
  const vw = document.documentElement.clientWidth;
  const available = vw - 328; // the main column sits right of the 328px panel (wide enough for the bio to fit in four even lines)
  const width = vw >= 1280
    ? (available - Math.max(76, 0.055 * vw) - 32 - 30) / 2 // two columns: left padding, right padding, 30px between
    : Math.min(640, available - 76 - 24); // single column
  return 88 + (width * h) / w; // 88px of top padding
}

export default function LeftPanel() {
  const pathname = usePathname();
  const isCaseStudy = pathname.startsWith('/work/');
  const slug = isCaseStudy ? pathname.split('/')[2] : null;
  const [nameHovered, setNameHovered] = useState(false);
  const [colophonOpen, setColophonOpen] = useState(false);
  const [speakerHovered, setSpeakerHovered] = useState(false);
  const colophonRef = useRef<HTMLDivElement>(null);
  const sayHiRef = useRef<HTMLDivElement>(null);
  // The gap above and below the navigation. It shrinks from the usual 48px just enough that the bottom of "Say hi" lines up with the bottom of the
  // first thumbnail at the top of the home page (never below 20px, never above 48px, so on very small or very large windows it simply stops short of lining up).
  // The thumbnail's position is worked out from the grid's own layout rules, not measured, so the gap is the same on every page (Work, About, CV) and never jumps.
  const [blockGap, setBlockGap] = useState(48);
  useLayoutEffect(() => {
    if (isCaseStudy) return;
    const measure = () => {
      const say = sayHiRef.current;
      if (!say) return;
      const thumbBottom = firstThumbnailBottom();
      if (thumbBottom === null) return;
      const sayBottom = say.getBoundingClientRect().bottom;
      setBlockGap(g => Math.round(Math.min(48, Math.max(20, g + (thumbBottom - sayBottom) / 2))));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [isCaseStudy, blockGap]);

  useEffect(() => {
    if (!colophonRef.current) return;
    if (colophonOpen) {
      gsap.fromTo(colophonRef.current,
        { opacity: 0, filter: 'blur(8px)', y: 8, pointerEvents: 'none' },
        { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.4, ease: 'power2.out', pointerEvents: 'auto' }
      );
    } else {
      gsap.to(colophonRef.current,
        { opacity: 0, filter: 'blur(8px)', y: 8, duration: 0.2, ease: 'power2.in', pointerEvents: 'none' }
      );
    }
  }, [colophonOpen]);

  return (
    <aside
      className="fixed left-0 top-0 h-full w-[328px] flex flex-col z-50"
      style={{ padding: '32px', paddingTop: isCaseStudy ? '40px' : '32px', background: 'var(--bg)', containerType: 'inline-size' }}
      onClick={() => setColophonOpen(false)}
    >
      {/* Name — hidden on case study pages */}
      {!isCaseStudy && (
        <Link href="/" className="inline-block w-fit">
          <h1
            className="leading-none"
            style={{ color: 'var(--text)', fontFamily: "'Dreamer TM', serif", fontFeatureSettings: '"ss01"', fontSize: '44px', marginBottom: '12px', letterSpacing: nameHovered ? '0.0385em' : '0.045em' }}
            onMouseEnter={() => { setNameHovered(true); play('select', { theme: 'bubble', emphasis: 'subtle' }); }}
            onMouseLeave={() => setNameHovered(false)}
          >
            {wordmarkLetters.map((l, i) => (
              <span key={i} style={{ fontFeatureSettings: nameHovered ? `"${l.set}"` : '"ss01"' }}>{l.ch}</span>
            ))}
          </h1>
        </Link>
      )}

      {isCaseStudy ? (
        <>
          {/* Back link */}
          <BackToWork className="mb-8" />

          <div className="flex-1" />

          {/* Case study section nav */}
          <div style={{ marginBottom: '32px' }}>
            <CaseStudyNav key={slug} sections={slug === 'sift' ? siftNavSections : slug === 'capstone' ? frogslayerNavSections : slug === 'project-three' ? loopyloopNavSections : slug === 'project-four' ? ebookNavSections : undefined} />
          </div>
        </>
      ) : (
        <>
          {/* Bio */}
          <div style={{ opacity: 0.8 }}>
          <p className="leading-normal" style={{ color: 'var(--text-muted)', fontSize: '18px', marginBottom: `${blockGap}px` }}>
            Hi, I&rsquo;m a product designer who&rsquo;s worked across content and design, with agency clients at{' '}
            <a href="https://www.tossthe.co.in/marketing-studio/cx-branding/" data-cuelume-tap="" data-cuelume-emphasis="subtle" target="_blank" rel="noopener noreferrer" className="decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit no-underline hover:underline px-[2px] -mx-[2px] rounded-[2px]">Toss the Coin{externalIcon}</a>,{' '}
            <span style={{ whiteSpace: 'nowrap' }}>in&#8209;house</span> teams at <a href="https://ankogcc.com/" data-cuelume-tap="" data-cuelume-emphasis="subtle" target="_blank" rel="noopener noreferrer" className="decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit no-underline hover:underline px-[2px] -mx-[2px] rounded-[2px]">Anko{externalIcon}</a>, and <Link href="/resume" data-cuelume-navigate="" data-cuelume-emphasis="subtle" className="underline decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit hover:no-underline px-[2px] -mx-[2px] rounded-[2px]">more</Link>.
          </p>
          </div>

          {/* Main nav */}
          <div style={{ marginBottom: `${blockGap}px` }}>
            <HookSidebar />
          </div>

          {/* Contact */}
          <div ref={sayHiRef} className="flex items-center flex-wrap gap-2" style={{ marginBottom: '32px' }}>
            <span className="text-[16px] sm:text-[17px] lg:text-[18px]" style={{
              color: 'var(--text)',
              fontFamily: 'var(--font-dm-sans)',
              fontStyle: 'italic',
              fontWeight: 400,
              paddingLeft: '2px',
            }}>
              Say hi:
            </span>
            <ContactLinks sizeCls="text-[18px]" />
          </div>
        </>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {isCaseStudy && <CaseStudyCarousel currentSlug={slug!} />}

      {!isCaseStudy && (
        <>
          {/* Colophon dialog — floats above bottom section, animated via GSAP */}
          <div
            ref={colophonRef}
            onClick={e => e.stopPropagation()}
            style={{ position: 'absolute', left: '20px', bottom: '95px', width: 'fit-content', background: '#F0F0EE', padding: '20px 22px', zIndex: 20, opacity: 0, pointerEvents: 'none' }}
          >
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span className="text-[16px] sm:text-[17px] lg:text-[18px]" style={{ fontFamily: 'var(--font-dm-sans)', color: 'var(--text)', fontStyle: 'italic', fontWeight: 400 }}>Colophon</span>
            </div>
            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {colophonLines.map((line, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <span aria-hidden style={{ flex: 'none', marginTop: '-1px' }}><PixelNumber n={i + 1} size={20} /></span>
                  <p style={{ margin: 0, fontFamily: 'var(--font-dm-sans)', fontSize: '17px', fontWeight: 400, fontStyle: 'normal', color: 'var(--text-muted)', opacity: 0.8, lineHeight: 1.4 }}>
                  {line.before}
                  {line.links.map((lk, j) => (
                    <span key={j}>
                      {j > 0 && <><br />{(line.join ?? ' and ').trimStart()}</>}
                      <a href={lk.href} target="_blank" rel="noopener noreferrer" className="decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit no-underline hover:underline px-[2px] -mx-[2px] rounded-[2px]">{lk.label}{externalIcon}</a>
                    </span>
                  ))}
                </p>
                </div>
              ))}
            </div>
          </div>

          {/* Sound toggle + clock */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25px' }}>
              <div style={{ opacity: 0.6 }}><LiveClock fontSize="17px" /></div>
              <div style={{ color: 'var(--text-muted)', fontSize: '17px', fontFamily: 'var(--font-dm-sans)', fontStyle: 'normal', fontWeight: 400, display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ opacity: 0.6 }}>2026</span>
                <span
                  aria-hidden
                  style={{
                    display: 'inline-block', width: 16, height: 16, flexShrink: 0,
                    // the same grey as the text on either side of it, and a little smaller than the sparkle between "Copy email" and "LinkedIn"
                    backgroundColor: 'var(--text-muted)', opacity: 0.6,
                    WebkitMaskImage: 'url("/images/Chunky Black Pixel Sparkle Icon (1).png")',
                    maskImage: 'url("/images/Chunky Black Pixel Sparkle Icon (1).png")',
                    WebkitMaskSize: 'contain', maskSize: 'contain',
                    WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat',
                    WebkitMaskPosition: 'center', maskPosition: 'center',
                  }}
                />
                <button
                  onClick={e => { e.stopPropagation(); play(colophonOpen ? 'close' : 'open', { theme: 'bubble', emphasis: 'subtle' }); setColophonOpen(v => !v); }}
                  aria-expanded={colophonOpen}
                  className="underline decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit hover:no-underline px-[2px] -mx-[2px] rounded-[2px]"
                  style={{ border: 'none', padding: 0, cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit', fontStyle: 'italic', fontWeight: 'inherit', opacity: 0.6 }}
                >
                  View colophon
                  <ChevronUp size={15} strokeWidth={1.5} aria-hidden style={{ display: 'inline', verticalAlign: 'middle', position: 'relative', top: '-1px', marginLeft: '3px', transform: colophonOpen ? 'rotate(180deg)' : 'none', transition: 'transform 200ms ease' }} />
                </button>
              </div>
            </div>
            <div onMouseEnter={() => setSpeakerHovered(true)} onMouseLeave={() => setSpeakerHovered(false)}
              style={{ background: 'var(--bg)', borderRadius: '50%', width: '34px', height: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: `1px solid ${speakerHovered ? 'var(--ink)' : 'var(--text-muted)'}`, opacity: 0.6, transition: 'border-color 150ms ease' }}>
              <SoundToggle hovered={speakerHovered} />
            </div>
          </div>
        </>
      )}
    </aside>
  );
}
