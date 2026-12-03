import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "../globals.css";

const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = {
  title: "Admin | Deepshikha",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="bg-cream">{children}</body>
    </html>
  );
}
