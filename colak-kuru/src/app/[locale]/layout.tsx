import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "../globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ÇOLAK & KURU Avukatlık Ortaklığı | Ankara",
    template: "%s | ÇOLAK & KURU Avukatlık Ortaklığı",
  },
  description:
    "Ankara merkezli ÇOLAK & KURU Avukatlık Ortaklığı; ceza, ticaret, iş ve bilişim hukuku alanlarında uzman hukuki danışmanlık hizmetleri sunmaktadır.",
  keywords: [
    "ankara avukatlık bürosu",
    "ceza hukuku avukatı",
    "ticaret hukuku",
    "iş hukuku ankara",
    "bilişim hukuku",
    "KVKK danışmanlık",
    "çolak kuru avukatlık",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "ÇOLAK & KURU Avukatlık Ortaklığı",
  },
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  
  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }
 
  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
 
  return (
    <html lang={locale} className={`${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
