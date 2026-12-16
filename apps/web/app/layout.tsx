import type { Metadata } from "next";
import localFont from "next/font/local";
import { Nunito } from "next/font/google";
// @ts-ignore -- Next.js resolves global CSS imports during bundling.
import "./globals.css";
import { GlobalProviders } from "~/providers/global";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "rayForms",
  description: "Build forms that feel alive",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} ${nunito.variable} font-(family-name:--font-nunito)`}>
        <GlobalProviders>{children}</GlobalProviders>
      </body>
    </html>
  );
}
