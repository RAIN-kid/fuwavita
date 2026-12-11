import type { Metadata } from "next";
import { Nunito, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-logo",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-signature",
});

export const metadata: Metadata = {
  title: "FUWAVITA | Women, Girls and Disability Inclusion in Tanzania",
  description:
    "FUWAVITA is a Tanzanian NGO advancing the rights, economic empowerment, leadership and inclusion of women, girls and children with disabilities through accessible programmes and partnerships.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} ${jakarta.variable} ${caveat.variable}`}>
      <body className="font-sans antialiased bg-white text-[#102532]">
        {children}
      </body>
    </html>
  );
}