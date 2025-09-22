import type { Metadata } from "next";
import { Lato, Merriweather } from "next/font/google";
import "./globals.css";
import { constructMetadata } from "@/lib/utils";

const MerriweatherSans = Merriweather({
  variable:'--font-marriweather',
  subsets: ['latin']
})

const LatoSans = Lato({
 variable: "--font-lato",
 subsets: ['latin'],
 weight: ["100", "300", "400", "700", "900"]
})

export const metadata: Metadata = constructMetadata({});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${MerriweatherSans.variable} ${LatoSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
