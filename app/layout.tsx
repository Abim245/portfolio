import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  title: "Binta | Software Developer",
  description: "Full-stack developer and aspiring Web3 engineer based in Nigeria.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}