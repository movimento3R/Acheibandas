import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AcheiBandas | A banda certa para o seu evento",
  description: "Encontre bandas e artistas para seu evento em todo o Brasil."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}