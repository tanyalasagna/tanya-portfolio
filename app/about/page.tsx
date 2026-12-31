import type { Metadata } from 'next';
import { Flower, GraduationCap, House } from 'lucide-react';
import BlurInStagger from '@/components/BlurInStagger';
import PolaroidStack from '@/components/PolaroidStack';
import AboutHoverLine from '@/components/AboutHoverLine';
import RolesSoFar from '@/components/RolesSoFar';

const headlineCls = 'text-[26px] sm:text-[29px] lg:text-[32px]';
const headlineStyle = { fontFamily: "'Dreamer TM', serif", fontFeatureSettings: '"ss01"', letterSpacing: '0.045em', lineHeight: 1.15, color: 'var(--text)' };
const pCls = 'text-[15px] lg:text-[16px] leading-relaxed mb-4';
const pStyle = { fontFamily: 'var(--font-dm-sans)', color: 'var(--text)' };

// Small line icons in the site's style, in place of emojis, set in the line of text
const ICON = { size: 17, strokeWidth: 1.5, 'aria-hidden': true, style: { display: 'inline', verticalAlign: 'middle', position: 'relative', top: '-1px', margin: '0 1px' } } as const;

const PHOTOS = [
  { src: '/images/about/about-4.webp', alt: 'A film photo of a beach with colorful buildings on a hill', caption: <>Goa, India <House {...ICON} /></>, number: 3 },
  { src: '/images/about/about-2.webp', alt: 'A hand holding a bouquet of crocheted daisies, tulips, and lavender', caption: <>Forever Flowers <Flower {...ICON} /></>, number: 2 },
  { src: '/images/about/about-1.webp', alt: 'Smiling in a graduation gown with a clock tower and sunset sky behind', caption: <>Hi, it&rsquo;s me! <GraduationCap {...ICON} /></>, number: 1 },
];

export const metadata: Metadata = { title: 'Info', alternates: { canonical: '/about' } };

export default function AboutPage() {
  return (
    // Centred in the right panel at the case-study width. The band beside the wordmark stays empty: the content starts level with the first line of the bio (100px down: the top of its capital letters).
    <div className="px-4 lg:pl-16 lg:pr-8 pb-32 lg:pb-20 pt-6 lg:pt-[100px]">
      {/* Starts 64px from the left panel from desktop (1024px) up. From 1280px the page is a grid of two columns (the right one up to 664px) with three rows that line up: the photos on the right; "A little about me..." on the left level with "Growing up..." on the right; and "Roles so far," on the left level with the first role (Purdue University) on the right. Narrower than that it is one column. */}
      <div className="md:mx-auto md:w-[70%] lg:mx-0 lg:w-full lg:max-w-[664px] xl:max-w-none">
      <BlurInStagger
        className="xl:grid xl:grid-cols-[minmax(150px,280px)_minmax(0,664px)] xl:gap-x-12 xl:items-baseline"
        itemClassNames={['xl:col-start-2 xl:row-start-1 xl:mb-10', 'hidden xl:block xl:col-start-1 xl:row-start-2', 'xl:hidden', 'xl:col-start-2 xl:row-start-2', 'xl:col-span-2 xl:row-start-3 xl:grid xl:grid-cols-subgrid']}
      >
      {/* Three Polaroid-style photos in a loose stack that fans out on hover */}
      <PolaroidStack photos={PHOTOS} />

      {/* Headline: Dreamer TM in ss01, with the m and e of "me" switched to ss02. No hover states. On desktop it sits in the left column. */}
      <h1 className={headlineCls} style={{ ...headlineStyle, letterSpacing: '0.07em', marginBottom: 0 }}>
        A little about <span style={{ fontFeatureSettings: '"ss02"' }}>me</span>
      </h1>
      {/* The same headline, between the photos and the text, where it sits when there is only one column */}
      <p aria-hidden className={`${headlineCls} mt-14 md:mt-10 mb-4`} style={{ ...headlineStyle, letterSpacing: '0.07em' }}>
        A little about <span style={{ fontFeatureSettings: '"ss02"' }}>me</span>
      </p>

      <div>
      {/* Body text */}
      <p className={`${pCls} about-peek-blur`} style={pStyle}>
        Growing up, I was always tinkering with clay, fabric, and scraps, filling journals and designing little web blogs. These interests have taken different forms over the years. Here&rsquo;s the (ongoing) journey:
      </p>
      {/* The story: each step marked with the pixel sparkle */}
      <ul className="about-peek-blur mb-4 flex flex-col gap-4" style={{ listStyle: 'none', padding: 0, margin: '0 0 16px' }}>
        {[
          <>My interests in media and storytelling led me to study Communication, English, and Psychology before starting my career in content.</>,
          <>Working alongside designers at a marketing agency, I loved seeing how ideas took shape through experimentation, iteration, and countless little decisions. Before long, I&rsquo;d unofficially made my way onto the design team.</>,
          <>Eager to get more involved in the design process, I decided to make things official, so to speak, with a master&rsquo;s in Human-Computer Interaction at Purdue.</>,
        ].map((item, i) => (
          <li key={i} className={`${pCls.replace('mb-4', '')} flex items-start gap-2.5`} style={pStyle}>
            <span
              aria-hidden
              className="mt-[4px] shrink-0"
              style={{
                display: 'inline-block', width: 18, height: 18, backgroundColor: 'var(--text-muted)',
                WebkitMaskImage: 'url("/images/Chunky Black Pixel Sparkle Icon (1).png")', maskImage: 'url("/images/Chunky Black Pixel Sparkle Icon (1).png")',
                WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center',
              }}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {/* The last line: two of its phrases are underlined and reveal pictures beside the text on hover */}
      <AboutHoverLine />
      </div>
      <RolesSoFar />
      </BlurInStagger>
      </div>
    </div>
  );
}
