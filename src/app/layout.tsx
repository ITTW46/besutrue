import type { Metadata } from "next";
import { Noto_Sans_Thai, Noto_Serif_Thai } from "next/font/google";
import "./globals.css";
import { getContent } from "@/lib/content";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const sansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  variable: "--font-sans-thai",
  weight: ["300", "400", "500", "600", "700"],
});

const serifThai = Noto_Serif_Thai({
  subsets: ["thai", "latin"],
  variable: "--font-serif-thai",
  weight: ["500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { business } = await getContent();
  return {
    title: `${business.name} | ${business.tagline}`,
    description: business.about,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { business } = await getContent();

  return (
    <html lang="th" className={`${sansThai.variable} ${serifThai.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar name={business.name} tagline={business.tagline} />
        <main className="flex-1">{children}</main>
        <Footer business={business} />
      </body>
    </html>
  );
}
