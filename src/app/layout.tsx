import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { NotificationProvider } from "@/components/ui/notification-system";
import { ToastProvider } from "@/components/ui/toast-system";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CyberSec Pro - Consultoria em Cibersegurança",
  description: "Serviços profissionais de cibersegurança: pentests, compliance LGPD, auditorias de segurança e consultoria especializada.",
  keywords: "cibersegurança, pentest, segurança da informação, LGPD, auditoria de segurança, consultoria",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.variable} antialiased bg-slate-900 text-white min-h-screen flex flex-col`}>
        <ToastProvider>
          <NotificationProvider>
            <Header />
            <main className="flex-1 pt-20">
              {children}
            </main>
            <Footer />
          </NotificationProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
