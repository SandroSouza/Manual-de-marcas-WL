import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "WL Studio — Manual da Marca",
  description: "Manual de marca da WL Studio: logo, cores, tipografia, posts e assets.",
  icons: { icon: "/brand/mascote.png" },
};

export const viewport: Viewport = {
  themeColor: "#0a0810",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={fontVariables}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
