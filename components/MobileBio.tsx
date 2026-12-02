'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import ContactLinks from './ContactLinks';

const externalIcon = <ArrowUpRight size={12} strokeWidth={1.75} style={{ display: 'inline', verticalAlign: 'middle', position: 'relative', top: '-1px', marginLeft: '2px' }} aria-hidden />;

export default function MobileBio() {
  const pathname = usePathname();
  if (pathname !== '/') return null;

  return (
    <div className="lg:hidden pt-10 pb-0 px-4">
      {/* Spacing on phones and tablets: 40px under the top bar, 24px between the bio and "Say hi" so they read as one group, 40px down to the first thumbnail (set in StaggeredGrid) */}
      <p className="leading-normal text-[17px]" style={{ color: 'var(--text)', marginBottom: '24px' }}>
        I&rsquo;m a product designer with roots in content and experience spanning research, writing, and interaction design. I&rsquo;ve worked with agency clients at{' '}
        <a href="https://www.tossthe.co.in/marketing-studio/cx-branding/" data-cuelume-tap="" data-cuelume-emphasis="subtle" target="_blank" rel="noopener noreferrer" className="decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit no-underline hover:underline px-[2px] -mx-[2px] rounded-[2px]">Toss the Coin{externalIcon}</a>,{' '}
        <span style={{ whiteSpace: 'nowrap' }}>in&#8209;house</span> teams at <a href="https://ankogcc.com/" data-cuelume-tap="" data-cuelume-emphasis="subtle" target="_blank" rel="noopener noreferrer" className="decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit no-underline hover:underline px-[2px] -mx-[2px] rounded-[2px]">Anko{externalIcon}</a>, and <Link href="/resume" data-cuelume-navigate="" data-cuelume-emphasis="subtle" className="underline decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit hover:no-underline px-[2px] -mx-[2px] rounded-[2px]">more</Link>.
      </p>
      {/* "Say hi:", then the two links one under the other */}
      <div className="flex items-start gap-2">
        <span className="text-[17px]" style={{
          color: 'var(--text)',
          fontFamily: 'var(--font-dm-sans)',
          fontStyle: 'italic',
          fontWeight: 400,
          paddingLeft: '2px',
        }}>
          Say hi:
        </span>
        <ContactLinks sizeCls="text-[17px]" stacked alignStart />
      </div>
    </div>
  );
}
