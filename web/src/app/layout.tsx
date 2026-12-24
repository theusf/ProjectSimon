import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { OngIcon } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: "Padrinho: ONGs de animais em Campinas e região", template: "%s | Padrinho" },
  description:
    "Encontre ONGs de proteção animal em Campinas e região, com endereço, site e redes sociais.",
  openGraph: { siteName: "Padrinho", locale: "pt_BR", type: "website" },
  robots: siteUrl ? undefined : { index: false },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-theme="light" className="light">
      <body className="bg-white text-foreground">
        <header className="border-b">
          <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 font-semibold">
            <Link href="/">
              <Logo className="text-2xl" />
            </Link>
            <Link href="/painel" className="-m-2 flex items-center gap-2 p-2 font-extrabold">
              SOU ONG
              <OngIcon className="size-6" />
            </Link>
          </nav>
        </header>
        <main className="mx-auto max-w-7xl p-4">{children}</main>
        <footer className="mx-auto max-w-7xl p-4 text-muted text-sm">
          <Link href="/privacidade" className="link text-muted">
            Privacidade
          </Link>
        </footer>
      </body>
    </html>
  );
}
