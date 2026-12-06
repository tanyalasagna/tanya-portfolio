import { ArrowUpRight, Download } from 'lucide-react';

export const RESUME_PDF = '/Tanya_Singh_Resume.pdf';
const linkCls = 'inline-flex items-center gap-1.5 text-[16px] lg:text-[18px] underline decoration-dotted decoration-[1.5px] decoration-current underline-offset-[4px] hover:no-underline px-[2px] -mx-[2px] rounded-[2px]';
const linkStyle = { color: 'var(--text)', fontFamily: 'var(--font-dm-sans)' };

// The two options at the top of the CV: open the resume PDF in a new tab, or download it. The row is as wide as the page is at 100%: the date starts at its left edge and the links end at its right edge.
export default function CvActions() {
  // The date this page was last built (that is, deployed), in Chicago time
  const updated = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/Chicago' });
  return (
    <div className="mx-auto min-[100rem]:ml-0 flex max-w-[816px] flex-wrap items-center justify-between gap-x-6 gap-y-2">
      <span className="text-[16px] lg:text-[18px]" style={{ ...linkStyle, color: 'var(--text-muted)', opacity: 0.6 }}>Last updated: {updated}</span>
      <div className="ml-auto flex flex-wrap items-center gap-x-6 gap-y-2">
      <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer" className={linkCls} style={linkStyle} data-cuelume-tap="" data-cuelume-emphasis="subtle">
        Open PDF
        <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden />
      </a>
      <a href={RESUME_PDF} download="Tanya_Singh_Resume.pdf" className={linkCls} style={linkStyle} data-cuelume-tap="" data-cuelume-emphasis="subtle">
        Download
        <Download size={16} strokeWidth={1.75} aria-hidden />
      </a>
      </div>
    </div>
  );
}
