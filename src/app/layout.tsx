import { Orbitron } from 'next/font/google';
import { headers } from 'next/headers';
import { Metadata } from 'next';
import './globals.css';

const orbitron = Orbitron({ subsets: ['latin'], weight: '700', variable: '--font-orbitron' });

export const metadata: Metadata = {
  title: 'Sofaine Robot | Elite Cybersecurity & AI Bot',
  description:
    'Sofaine Robot is your ultimate gateway to elite cybersecurity, next-gen AI, and the hidden web. Unlock exclusive zero-day exploits, advanced AI models, and deep web resources — all in one Telegram bot.',
  openGraph: {
    title: 'Sofaine Robot | Elite Cybersecurity & AI Bot',
    description:
      'Sofaine Robot is your ultimate gateway to elite cybersecurity, next-gen AI, and the hidden web. Unlock exclusive zero-day exploits, advanced AI models, and deep web resources.',
    type: 'website',
    url: 'https://sofainerobot.vercel.app',
    siteName: 'Sofaine Robot',
    images: [
      {
        url: '/sa-logo.png',
        width: 512,
        height: 512,
        alt: 'Sofaine Robot logo',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sofaine Robot | Elite Cybersecurity & AI Bot',
    description:
      'Sofaine Robot is your ultimate gateway to elite cybersecurity, next-gen AI, and the hidden web.',
    images: ['/sa-logo.png'],
  },
};

/**
 * Root Layout.
 *
 * Calling `await headers()` forces DYNAMIC rendering for every request. This
 * is REQUIRED for the CSP nonce to work: the middleware sets `x-nonce` on the
 * request, and we read it here so Next.js can apply the per-request nonce to
 * the scripts it injects (runtime / HMR) and to any inline scripts we render.
 *
 * Because the layout is dynamic, the response is not statically optimized,
 * which is the intended trade-off for per-request nonce-based CSP.
 */
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  const nonce = headersList.get('x-nonce') ?? undefined;

  return (
    <html lang="en" className="dark bg-[#050505]">
      <body className={`${orbitron.variable} text-white antialiased bg-[#050505] overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
