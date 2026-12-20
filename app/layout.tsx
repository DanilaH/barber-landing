import type { Metadata } from "next";
import { Inter, Roboto_Condensed } from "next/font/google";
import { isBookingDemo } from "./booking-mode";
import "./globals.css";

const inter = Inter({
  subsets: ["cyrillic", "latin"],
  display: "swap",
  variable: "--font-inter",
});

const robotoCondensed = Roboto_Condensed({
  subsets: ["cyrillic", "latin"],
  display: "swap",
  variable: "--font-roboto-condensed",
});

const deploymentHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const metadataBase = new URL(
  deploymentHost ? `https://${deploymentHost}` : "http://localhost:3000",
);

const title = isBookingDemo ? "Грань — демо сайта барбершопа" : "Грань — барбершоп в Екатеринбурге";
const description = isBookingDemo
  ? "Пример сайта барбершопа с каталогом услуг и формой записи. Настоящей записи и отправки данных нет."
  : "Мужская стрижка, борода, детская стрижка. Фиксированная цена, запись без звонков, ответ за 15 минут. Екатеринбург, ул. Малышева, 51.";

export const metadata: Metadata = {
  metadataBase,
  applicationName: "Грань",
  title: {
    default: title,
    template: "%s | Грань",
  },
  description,
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "Грань",
    title,
    description,
    images: [
      {
        url: "/social-preview.png",
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/social-preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${robotoCondensed.variable} scroll-smooth`}
    >
      <body>{children}</body>
    </html>
  );
}
