import type { Metadata } from 'next';
import { projects } from '@/data/projects';
import { notFound } from 'next/navigation';
import CaseStudyCover from '@/components/CaseStudyCover';
import CaseStudyContent from '@/components/CaseStudyContent';
import SiftCaseStudyContent from '@/components/SiftCaseStudyContent';
import FrogslayerCaseStudyContent from '@/components/FrogslayerCaseStudyContent';
import LoopyloopCaseStudyContent from '@/components/LoopyloopCaseStudyContent';
import PixelNumber from '@/components/PixelNumber';
import EbookCaseStudyContent from '@/components/EbookCaseStudyContent';
import ReachOutLink from '@/components/ContactDialog';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.title, alternates: { canonical: `/work/${slug}` } } : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="px-4 lg:px-5 xl:px-8 lg:w-[max(75%,min(100%,760px))] lg:mx-auto pb-32 lg:pb-20" style={{ paddingTop: '40px' }}>
      <CaseStudyContent>
        {/* Cover */}
        <div><CaseStudyCover project={project} /></div>

        {/* Title + subtitle */}
        <div>
          <h1 className="leading-none mb-2 text-[18px] lg:text-[20px]" style={{ color: 'var(--text)', fontFamily: 'var(--font-dm-sans)', fontWeight: 500, fontStyle: 'normal' }}>
            {project.displayTitle ?? project.title}
            {project.tags.length > 0 && (
              <span style={{ opacity: 0.8, fontWeight: 400, fontStyle: 'normal' }}>{' '}({project.tags.join(', ')})</span>
            )}
          </h1>
          {project.subtitle && (
            <p className="mb-6 lg:mb-8 text-[32px] lg:text-[44px]" style={{ color: 'var(--text-muted)', fontFamily: "'Dreamer TM', serif", fontFeatureSettings: '"ss01"', fontWeight: 900, letterSpacing: '0.045em', lineHeight: 1.1 }}>
              {project.subtitle.split('-').map((part, i, arr) => (
                <span key={i}>{part}{i < arr.length - 1 && <span style={{ fontFamily: 'var(--font-dm-sans)', fontWeight: 400, letterSpacing: 0 }}>-</span>}</span>
              ))}
            </p>
          )}
        </div>

        {/* Metadata */}
        <section id="intro" className="scroll-mt-8 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: 'Role', value: project.role.join('\n') },
              { label: 'Timeline', value: project.duration },
              { label: project.teamLabel ?? 'Team', value: project.team },
              { label: project.toolsLabel ?? 'Tools', value: project.tools.join('\n') },
            ].map(({ label, value }) => (
              <div key={label} style={{ padding: '20px 18px', background: '#F0F0EE' }}>
                <div className="mb-3 text-[15px] sm:text-[16px] lg:text-[18px]" style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>{label}</div>
                <div className="text-[15px] sm:text-[16px] lg:text-[18px]" style={{ color: 'var(--text)', fontFamily: 'var(--font-dm-sans), sans-serif', lineHeight: 1.5, whiteSpace: 'pre-line' }}>{value}</div>
              </div>
            ))}
          </div>

          {/* LoopyLoop only: what this write-up covers. A full-width block under the four above, the same 12px gap away and styled the same */}
          {project.slug === 'project-three' && (
            <div className="mt-3" style={{ padding: '20px 18px', background: '#F0F0EE' }}>
              <div className="mb-3 flex items-center gap-2 text-[15px] sm:text-[16px] lg:text-[18px]" style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
                <PixelNumber n="!" size={18} />
                Note
              </div>
              <div className="text-[15px] sm:text-[16px] lg:text-[18px]" style={{ color: 'var(--text)', fontFamily: 'var(--font-dm-sans), sans-serif', lineHeight: 1.5 }}>
                <p style={{ margin: '0 0 12px' }}>
                  LoopyLoop was designed as a complete marketplace where fiber artists could buy, sell, and manage their creative projects. <span style={{ fontWeight: 500 }}>This case study highlights two flagship features: the <em>Material Identifier</em> and <em>Pattern Writing Tool</em>.</span>
                </p>
                <p style={{ margin: 0 }}>
                  For a closer look at the rest of the platform, <ReachOutLink topic="LoopyLoop">feel free to reach out</ReachOutLink>
                  <ArrowRight size={18} strokeWidth={1.75} aria-hidden style={{ display: 'inline', verticalAlign: 'middle', position: 'relative', top: '-1px', marginLeft: '6px' }} />
                </p>
              </div>
            </div>
          )}

          {/* eBook only: confidentiality note, same block style as the LoopyLoop note */}
          {project.slug === 'project-four' && (
            <div className="mt-3" style={{ padding: '20px 18px', background: '#F0F0EE' }}>
              <div className="mb-3 flex items-center gap-2 text-[15px] sm:text-[16px] lg:text-[18px]" style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
                <PixelNumber n="!" size={18} />
                Note
              </div>
              <div className="text-[15px] sm:text-[16px] lg:text-[18px]" style={{ color: 'var(--text)', fontFamily: 'var(--font-dm-sans), sans-serif', lineHeight: 1.5 }}>
                <p style={{ margin: '0 0 12px' }}>
                  This project was completed for a client during my time at{' '}
                  <a href="https://www.tossthe.co.in/marketing-studio/cx-branding/" target="_blank" rel="noopener noreferrer" data-cuelume-tap="" data-cuelume-emphasis="subtle" className="decoration-[1.5px] decoration-current underline-offset-[4px] text-inherit no-underline hover:underline px-[2px] -mx-[2px] rounded-[2px]">
                    Toss the Coin<ArrowUpRight size={14} strokeWidth={1.75} aria-hidden style={{ display: 'inline', verticalAlign: 'middle', position: 'relative', top: '-1px', marginLeft: '2px' }} />
                  </a>, a marketing agency. Identifying details have been omitted for confidentiality.
                </p>
                <p style={{ margin: 0 }}>
                  To learn more, <ReachOutLink topic="Return on Imagination">feel free to reach out</ReachOutLink>
                  <ArrowRight size={18} strokeWidth={1.75} aria-hidden style={{ display: 'inline', verticalAlign: 'middle', position: 'relative', top: '-1px', marginLeft: '6px' }} />
                </p>
              </div>
            </div>
          )}
        </section>

        {project.slug === 'sift' ? (
          <SiftCaseStudyContent />
        ) : project.slug === 'capstone' ? (
          <FrogslayerCaseStudyContent />
        ) : project.slug === 'project-three' ? (
          <LoopyloopCaseStudyContent />
        ) : project.slug === 'project-four' ? (
          <EbookCaseStudyContent />
        ) : (
          <>
            {/* Research */}
            <div>
              <div aria-hidden className="h-px mb-16" />
              <section id="research" className="scroll-mt-8 mb-16">
                <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--text)' }}>Research</h2>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>Research findings and process coming soon.</p>
              </section>
            </div>

            {/* Designs */}
            <div>
              <div aria-hidden className="h-px mb-16" />
              <section id="designs" className="scroll-mt-8 mb-16">
                <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--text)' }}>Designs</h2>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>Final designs coming soon.</p>
              </section>
            </div>

            {/* Reflections */}
            <div>
              <div aria-hidden className="h-px mb-16" />
              <section id="reflections" className="scroll-mt-8 mb-16">
                <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--text)' }}>Reflections</h2>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>Reflections coming soon.</p>
              </section>
            </div>
          </>
        )}
      </CaseStudyContent>
    </div>
  );
}
