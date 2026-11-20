import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CoverageReporter } from "@/components/coverage-reporter";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Demo Shop",
  description: "Sample storefront: sign in, browse, buy",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
        {process.env.NEXT_PUBLIC_COVERAGE === "1" && <CoverageReporter />}
      </body>
    </html>
  );
}
