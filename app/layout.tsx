import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Script from "next/script";
import localFont from 'next/font/local'
import { AppLayout } from "./AppLayout";

const robotoCondensed = localFont({
  src: '../public/fonts/Roboto_Condensed-Black.ttf',
  variable: "--font-roboto-condensed",
  display: "swap" //if the font is not loaded, use a fallback font

})
export const metadata: Metadata = {
  title: "Dipanwita Bala",
  description: "Frontend Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
  <body className={`${robotoCondensed.variable} antialiased`}>
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="system"
      enableSystem
    >
      <AppLayout>
        {children}
      </AppLayout>
    </ThemeProvider>
  </body>
</html>

  );
}
