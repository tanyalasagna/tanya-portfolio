'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';

const externalIcon = <ArrowUpRight size={12} strokeWidth={1.75} style={{ display: 'inline', verticalAlign: 'middle', position: 'relative', top: '-1px', marginLeft: '2px', marginRight: '-2px' }} aria-hidden />;

export default function MobileBio() {
  const pathname = usePathname();
  if (pathname !== '/') return null;

  return (
    <div className="lg:hidden pt-10 pb-0 px-4">
      {/* Spacing on phones and tablets: 40px under the top bar, 40px down to the first thumbnail (set in StaggeredGrid) */}
      <p className="leading-normal text-[15px]" style={{ color: 'var(--text)' }}>
        I&rsquo;m a product designer with experience across research, content, and digital product design, having worked with agency clients at{' '}
        <a href="https://www.tossthe.co.in/marketing-studio/cx-branding/" data-cuelume-tap="" data-cuelume-emphasis="subtle" target="_blank" rel="noopener noreferrer" className="decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit no-underline px-[2px] -mx-[2px] rounded-[2px]">Toss the <span style={{ whiteSpace: 'nowrap' }}>Coin{externalIcon}</span></a>,{' '}
        <span style={{ whiteSpace: 'nowrap' }}>in&#8209;house</span> teams at <a href="https://ankogcc.com/" data-cuelume-tap="" data-cuelume-emphasis="subtle" target="_blank" rel="noopener noreferrer" className="decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit no-underline px-[2px] -mx-[2px] rounded-[2px]"><span style={{ whiteSpace: 'nowrap' }}>Anko{externalIcon}</span></a>, and <Link href="/resume" data-cuelume-navigate="" data-cuelume-emphasis="subtle" className="underline decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit hover:no-underline px-[2px] -mx-[2px] rounded-[2px]">more</Link>.
      </p>
    </div>
  );
}
