import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Financial Home App",
  description: "Monorepo Next.js application"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
