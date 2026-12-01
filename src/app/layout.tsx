import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sriram Portfolio — Sriram A",
  description:
    "Portfolio of Sriram A, Software Developer 2 specializing in Drupal 7–11 backend architecture, PHP, large-scale CMS migrations, Apache Solr, and Adobe Experience Manager (AEM).",
  verification: {
    google: "cCQPiFXJ51hAuEYCakw4JnQSA1kJbfozOKTcMGtppko",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0a0a0c] text-[#f5f5f7] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
