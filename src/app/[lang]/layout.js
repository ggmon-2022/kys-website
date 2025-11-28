import { Noto_Sans_Malayalam } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getDictionary } from '@/lib/get-dictionary';
import '../globals.css';
import { i18n } from '@/i18n-config';

const malayalam = Noto_Sans_Malayalam({
  subsets: ['malayalam'],
  weight: ['400', '700'],
  variable: '--font-malayalam',
});

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export const metadata = {
  title: 'Kerala Yukthivadi Sangham',
  description: 'Official Website of KYS',
  icons: {
    icon: '/assets/kys.png',
  },
};

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <html lang={lang}>
      <body className={malayalam.className}>
        {/* Pass the dictionary and current language to Navbar */}
        <Navbar dict={dict} lang={lang} />

        <main className="min-h-screen">
          {children}
        </main>

        <Footer dict={dict} lang={lang} />
      </body>
    </html>
  );
}
