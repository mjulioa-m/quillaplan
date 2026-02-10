import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "./components/Toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QuillaPlan - Qué hacer en Barranquilla",
  description: "La guía definitiva de planes y eventos en Barranquilla. Rumba, comida, cultura y planes gratis.",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#FF6B00",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans bg-[#ffffff] text-[#171717] min-h-screen h-screen overflow-x-hidden max-w-[100vw]`}
      >
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
