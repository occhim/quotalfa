import '../globals.css';
import '../theme.css';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';

// Layout minimo per i calcolatori incorporati in altri siti: niente intestazione, piè di pagina o statistiche.
const sans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata = { robots: { index: false, follow: true } };

export default function EmbedLayout({ children }) {
  return (
    <html lang='en' className={`${sans.variable} ${mono.variable}`} style={{ '--font-display': 'var(--font-sans)' }}>
      <body style={{ background: 'transparent' }}>{children}</body>
    </html>
  );
}
