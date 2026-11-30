import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import Script from 'next/script';
import '@/app/globals.css';
import { baseUrl, siteMetadata } from '@/lib/content';

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: siteMetadata.title,
  description: siteMetadata.description,
  alternates: {
    canonical: baseUrl,
  },
  icons: siteMetadata.icons,
  openGraph: siteMetadata.openGraph,
  twitter: siteMetadata.twitter,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${ibmPlexSans.variable} ${ibmPlexMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var storedTheme = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var theme = storedTheme || (prefersDark ? 'dark' : 'light');
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={ibmPlexSans.className}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}

        {/* Only load analytics & tracking in production to avoid polluting localhost data */}
        {process.env.NODE_ENV === 'production' && (
          <>
            {/* Google Analytics (gtag.js) */}
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=G-NVB0CD06KS"
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-NVB0CD06KS');
              `}
            </Script>

            {/* Microsoft Clarity (Cookieless) */}
            <Script id="microsoft-clarity" strategy="lazyOnload">
              {`
                (function(c,l,a,r,i,t,y){
                    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                    c[a]("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
                    c[a]("consent", false);
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "ycy8e8m6i2");
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
