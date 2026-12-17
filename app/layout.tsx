import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { SplashScreen } from "@/components/SplashScreen";
import { TourProvider } from "@/components/TourProvider";
import "./tema.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rangka Hak — Peta hak dalam 60 detik",
  description:
    "Ceritakan masalahmu, lihat pasal yang melindungimu, dan buat surat resminya. Literasi hukum harian untuk warga Indonesia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-canvas-base font-sans text-ink-primary antialiased">
        <SplashScreen />
        <MotionProvider>
          <TourProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </TourProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
