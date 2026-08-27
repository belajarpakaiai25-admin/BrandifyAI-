import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/lib/context/app-context";
import { Navigation } from "@/components/navigation";
import { ApiKeyModal } from "@/components/api-key/api-key-modal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brandify AI — Lihat Brandmu Sebelum Ada",
  description:
    "Buat logo dengan AI atau unggah milikmu, lalu visualisasikan brandmu secara instan pada produk nyata, kemasan, pakaian, dan masih banyak lagi.",
  keywords: ["brand identity", "pembuat logo", "AI branding", "mockup generator", "visualisasi brand"],
  openGraph: {
    title: "Brandify AI — Lihat Brandmu Sebelum Ada",
    description: "Ubah ide menjadi brand. Buat logo AI dan visualisasikan di produk nyata.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={inter.variable}>
      <body>
        <AppProvider>
          <Navigation />
          <ApiKeyModal />
          {/* Main content — offset for sidebar on desktop, header on mobile */}
          <main className="lg:pl-60 pt-14 lg:pt-0 min-h-screen">
            {children}
          </main>
        </AppProvider>
      </body>
    </html>
  );
}
