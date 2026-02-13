import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "./components/Toast";
import { ThemeProvider } from "./components/ThemeProvider";
import OfflineBanner from "./components/OfflineBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://quillaplan.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "QuillaPlan - Qué hacer en Barranquilla",
  description: "La guía definitiva de planes y eventos en Barranquilla. Rumba, comida, cultura y planes gratis.",
  manifest: "/manifest.json",
  openGraph: {
    siteName: "QuillaPlan",
    locale: "es_CO",
  },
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
    <html lang="es" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var v=localStorage.getItem('quillaplan-theme');var d=v==='dark'||(!v&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans bg-[var(--background)] text-[var(--foreground)] min-h-screen h-screen overflow-x-hidden max-w-[100vw] transition-colors duration-200`}
      >
        <ThemeProvider>
          <OfflineBanner />
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
