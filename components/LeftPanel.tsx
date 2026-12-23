'use client';
import Link from 'next/link';
import SayHiHooks from './SayHiHooks';
import HookSidebar from './HookSidebar';
import CaseStudyNav from './CaseStudyNav';
import { useState } from 'react';
import { play } from 'cuelume';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { siftNavSections } from './SiftCaseStudyContent';
import { frogslayerNavSections } from './FrogslayerCaseStudyContent';
import { loopyloopNavSections } from './LoopyloopCaseStudyContent';
import CaseStudyCarousel from './CaseStudyCarousel';
import BackToWork from './BackToWork';

const externalIcon = <ArrowUpRight size={12} strokeWidth={1.75} style={{ display: 'inline', verticalAlign: 'middle', position: 'relative', top: '-1px', marginLeft: '2px', marginRight: '-2px' }} aria-hidden />;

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



export default function LeftPanel() {
  const pathname = usePathname();
  const isCaseStudy = pathname.startsWith('/work/');
  const slug = isCaseStudy ? pathname.split('/')[2] : null;
  const [nameHovered, setNameHovered] = useState(false);
  return (
    <aside
      className="fixed left-0 top-0 h-full w-[328px] flex flex-col z-50"
      style={{ padding: '32px', paddingTop: isCaseStudy ? '40px' : '32px', background: 'var(--bg)', containerType: 'inline-size' }}
    >
      {/* Name — hidden on case study pages */}
      {!isCaseStudy && (
        <Link href="/" className="inline-block w-fit">
          <h1
            className="leading-none"
            style={{ color: 'var(--text)', fontFamily: "'Dreamer TM', serif", fontFeatureSettings: '"ss01"', fontSize: '44px', marginBottom: '16px', letterSpacing: nameHovered ? '0.0385em' : '0.045em' }}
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
            <CaseStudyNav key={slug} sections={slug === 'sift' ? siftNavSections : slug === 'frogslayer' ? frogslayerNavSections : slug === 'loopyloop' ? loopyloopNavSections : undefined} />
          </div>
        </>
      ) : (
        <>
          {/* Bio */}
          <div style={{ opacity: 0.8 }}>
          <p className="leading-normal" style={{ color: 'var(--text-muted)', fontSize: '15px', marginBottom: '36px' }}>
            I&rsquo;m a product designer with experience across research, content, and digital product design, having worked with agency clients at{' '}
            <a href="https://www.tossthe.co.in/marketing-studio/cx-branding/" data-cuelume-tap="" data-cuelume-emphasis="subtle" target="_blank" rel="noopener noreferrer" className="decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit no-underline px-[2px] -mx-[2px] rounded-[2px]">Toss the <span style={{ whiteSpace: 'nowrap' }}>Coin{externalIcon}</span></a>,{' '}
            <span style={{ whiteSpace: 'nowrap' }}>in&#8209;house</span> teams at <a href="https://ankogcc.com/" data-cuelume-tap="" data-cuelume-emphasis="subtle" target="_blank" rel="noopener noreferrer" className="decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit no-underline px-[2px] -mx-[2px] rounded-[2px]"><span style={{ whiteSpace: 'nowrap' }}>Anko{externalIcon}</span></a>, and <Link href="/resume" data-cuelume-navigate="" data-cuelume-emphasis="subtle" className="underline decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit hover:no-underline px-[2px] -mx-[2px] rounded-[2px]">more</Link>.
          </p>
          </div>

          {/* Main nav */}
          <div style={{ marginBottom: '40px' }}>
            <HookSidebar />
          </div>

          {/* Contact: a hook out to each link, like the Navigation list */}
          <div style={{ marginBottom: '32px' }}>
            <SayHiHooks />
          </div>
        </>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {isCaseStudy && <CaseStudyCarousel currentSlug={slug!} />}
    </aside>
  );
}
