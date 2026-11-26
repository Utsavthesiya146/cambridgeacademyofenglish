import type { Metadata } from 'next';
import { Raleway } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import SiteChrome from '@/components/SiteChrome';
import CounsellingModal from '@/components/CounsellingModal';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import { OrganizationSchema } from '@/components/StructuredData';

// Raleway is the academy's original brand typeface (cambridgeacademyofenglish.com).
const raleway = Raleway({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-raleway',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://cambridgeacademyofenglish.vercel.app'),
  title: {
    default: 'Cambridge Academy of English | India’s No 1 Language Academy',
    template: '%s',
  },
  description:
    'Speak with Confidence. Communicate with Excellence. 21 Years of Excellence in English Language Training, IELTS, PTE, Foreign Languages, and Kids English in Bangalore.',
  keywords: [
    'English Language Academy in Bangalore',
    'Best English Speaking Classes in Bangalore',
    'Spoken English Classes in Bangalore',
    'IELTS Coaching in Bangalore',
    'PTE Coaching in Bangalore',
    'English Language Training in Bangalore',
    'German Language Classes in Bangalore',
    'French Language Classes in Bangalore',
    'English Classes for Kids in Bangalore',
    'Cambridge Academy of English',
  ],
  authors: [{ name: 'Cambridge Academy of English' }],
  creator: 'Cambridge Academy of English',
  publisher: 'Cambridge Academy of English',
  icons: {
    icon: '/favicon.ico',
    apple: '/images/logo.png',
  },
  openGraph: {
    title: 'Cambridge Academy of English | Bangalore, India',
    description:
      'India’s No 1 Language Academy. 21 Years of Excellence in English Language Training, IELTS, PTE, and Foreign Languages in Bangalore.',
    url: 'https://cambridgeacademyofenglish.vercel.app',
    siteName: 'Cambridge Academy of English',
    images: [
      {
        url: '/images/og-share-cover.jpg',
        width: 1200,
        height: 630,
        alt: 'Cambridge Academy of English Classroom',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cambridge Academy of English | Bangalore',
    description:
      'India’s No 1 Language Academy. 21 Years of Excellence in English Language Training.',
    images: ['/images/og-share-cover.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION_ID || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={raleway.variable}>
      <head>
        <OrganizationSchema />
        <GoogleAnalytics />
      </head>
      <body className="min-h-screen flex flex-col font-sans overflow-x-hidden text-ink antialiased">
        <SiteChrome>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />

          {/* Global Conversion Widgets */}
          <FloatingWhatsApp />
          <CounsellingModal />
        </SiteChrome>

        {/* Google Translate Integration */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              function googleTranslateElementInit() {
                if (window.google && window.google.translate) {
                  new window.google.translate.TranslateElement(
                    { pageLanguage: 'en' },
                    'google_translate_element'
                  );
                }
              }
            `,
          }}
        />
        <script
          type="text/javascript"
          src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          async
        ></script>
      </body>
    </html>
  );
}
