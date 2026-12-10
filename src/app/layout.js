import { Inter, Fraunces } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata = {
  title: 'Study Portal | AI-Powered Student Browser for Driving Tests',
  description: 'Choose your centres. Get alerted. Book your UK driving test.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased bg-[#F7F5F0] text-[#181A18] selection:bg-[#E6EFE9] selection:text-[#14573F]">
        {children}
      </body>
    </html>
  );
}