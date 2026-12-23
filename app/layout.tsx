import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import Script from 'next/script';
import Link from 'next/link';
import './globals.css';
import { DESCRIPTION, SITE_NAME, SITE_URL, TITLE } from '@/data/site';

import { ThemeProvider } from '@/components/ThemeProvider';
import LeftPanel from '@/components/LeftPanel';
import MobileNav from '@/components/MobileNav';
import PageTransition from '@/components/PageTransition';
import ThemeTransition from '@/components/ThemeTransition';
import CuelumeProvider from '@/components/CuelumeProvider';
import MobileBio from '@/components/MobileBio';
import CaseStudyFooter from '@/components/CaseStudyFooter';
import CoverTransitionOverlay from '@/components/CoverTransition';

// The title and description for search results, the browser tab and the preview card when a link is shared. Other pages set their own title,
// shown as "Info - Tanya Singh". The preview image is a screenshot of the landing page (app/opengraph-image.jpg and app/twitter-image.jpg,
// 1200x630); replace both files to update it.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s - ${SITE_NAME}` },
  description: DESCRIPTION,
  openGraph: { type: 'website', siteName: SITE_NAME, title: TITLE, description: DESCRIPTION },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <ThemeProvider>
          <CuelumeProvider />
          {/* Canvas background transition — sits at z-index 0, behind all content */}
          <ThemeTransition />

          {/* === Mobile nav (header + overlay menu) === */}
          <MobileNav />

          {/* Mobile/tablet fixed footer on case study pages — outside PageTransition so its transform can't move it */}
          <CaseStudyFooter />

          {/* The clicked thumbnail, carried across to the case study cover */}
          <CoverTransitionOverlay />

          {/* Left panel — fixed, hidden below lg */}
          <div className="hidden lg:block">
            <LeftPanel />
          </div>

          {/* A soft blur over the bottom 32px of the page (desktop), so content that runs past the edge reads as continuing; fades out upward (switched off on the landing page, see globals.css) */}
          <div
            aria-hidden
            className="page-bottom-blur hidden lg:block fixed bottom-0 right-0 left-[328px] h-8 z-40 pointer-events-none"
            style={{
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              maskImage: 'linear-gradient(to top, black, transparent)',
              WebkitMaskImage: 'linear-gradient(to top, black, transparent)',
            }}
          />

          {/* Right / main content — document scrolls, left panel is fixed */}
          <main
            className="lg:ml-[328px] pt-14 lg:pt-0"
            id="main-scroll"
          >
              {/* Mobile/tablet-only bio — only on home page */}
              <MobileBio />

              <PageTransition>{children}</PageTransition>
            </main>

          {/* The black footer at the very end of every page, the whole width of the window: on desktop it slides up over the fixed left panel */}

        </ThemeProvider>
        {/* Vercel Web Analytics: counts visits on the deployed site (switch it on under Analytics in the Vercel project) */}
        <Analytics />
        {/* Microsoft Clarity (project zlw6bx4y58): heatmaps and session recordings. Only on the deployed site, so visits while building aren't recorded */}
        {process.env.NODE_ENV === 'production' && (
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "zlw6bx4y58");`}
          </Script>
        )}
      </body>
    </html>
  );
}
