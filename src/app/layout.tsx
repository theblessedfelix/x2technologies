import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ScrollTransitions } from "./scroll-transitions";
import { ContactModal } from "./contact-modal";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "X2 Technologies",
  description: "Modern IT partnerships for growing businesses."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ScrollTransitions />
        <ContactModal />
        {children}
      </body>
    </html>
  );
}
