import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "JN MFUMU SERVICE | Entreprise multiservices",
  description:
    "JN MFUMU SERVICE accompagne particuliers, entreprises et organisations avec des prestations professionnelles multiservices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${plusJakarta.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-slate-900">
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <div className="flex-1 pb-20 lg:pb-0">{children}</div>
          <SiteFooter />
          <WhatsAppButton />
        </div>
      </body>
    </html>
  );
}
