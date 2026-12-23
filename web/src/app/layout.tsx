import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { CrownIcon } from "@/components/CrownIcon";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: "Me Apadrinha: ONGs de animais em Campinas", template: "%s | Me Apadrinha" },
  description: "Encontre ONGs de proteção animal em Campinas, com endereço, site e redes sociais.",
  openGraph: { siteName: "Me Apadrinha", locale: "pt_BR", type: "website" },
  robots: siteUrl ? undefined : { index: false },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-theme="light" className="light">
      <body className="bg-white text-neutral-900">
        <header className="border-b">
          <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 font-semibold">
            <Link href="/" className="flex items-center gap-2 text-xl">
              <CrownIcon className="text-amber-500" /> Me Apadrinha
            </Link>
            <Link href="/painel">Sou uma ONG</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-7xl p-4">{children}</main>
        <footer className="mx-auto max-w-7xl p-4 text-neutral-600 text-sm">
          <Link href="/privacidade" className="underline">
            Privacidade
          </Link>
        </footer>
      </body>
    </html>
  );
}
