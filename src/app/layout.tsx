import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "{{YOUR_NAME}} - {{YOUR_TITLE}}",
  description: "{{YOUR_BIO}}",
  keywords: ["portfolio", "developer", "{{YOUR_TITLE}}"],
  authors: [{ name: "{{YOUR_NAME}}" }],
  openGraph: {
    title: "{{YOUR_NAME}} - {{YOUR_TITLE}}",
    description: "{{YOUR_BIO}}",
    url: "{{DOMAIN}}",
    siteName: "{{YOUR_NAME}} Portfolio",
    images: [
      {
        url: "{{DOMAIN}}/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "{{YOUR_NAME}} Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "{{YOUR_NAME}} - {{YOUR_TITLE}}",
    description: "{{YOUR_BIO}}",
    images: ["{{DOMAIN}}/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100`}
      >
        {children}
      </body>
    </html>
  );
}
