import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import "./globals.css";
import TanStackProvider from "@/components/TanStackProvider/TanStackProvider";

const interSans = Inter({
  variable: '--font-family',
  subsets: ['latin'],
  display: 'swap',
  preload: true,
});


export const metadata: Metadata = {
  title: "Nanny Sevices",
  description: "Find trusted babysitters and nannies for all occasions.",
 icons: {
    icon: "/favicon.ico",
  },
 openGraph: {
  // title: "TravelTrucks",
  // description: "Find the best campers for your next trip.",
  // url: "https://project-campers.vercel.app/",
},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   <html lang="en"
    data-scroll-behavior="smooth">
      <body className={`${interSans.variable}`}>
        <TanStackProvider>
          {children}
</TanStackProvider>
      </body>
    </html>
  );
}
