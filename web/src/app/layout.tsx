import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { pages } from "@/lib/pages";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Fairly OddFont, de Aryel Filipe: logo, título da busca e links das cidades.
const fairly = localFont({ src: "../fonts/fairlyoddfont.woff2", variable: "--font-fairly" });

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
    <html lang="pt-BR" data-theme="light" className={`light ${fairly.variable}`}>
      <body className="bg-white text-foreground">
        <header className="border-b">
          <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 font-semibold">
            <Link href="/">
              <Logo className="text-4xl" />
            </Link>
            {/* "SOU ONG" (link para /painel, com OngIcon) volta quando o banco aceitar o Cloudflare. */}
          </nav>
        </header>
        <main className="mx-auto max-w-7xl p-4">{children}</main>
        <footer className="mx-auto max-w-7xl p-4 text-sm">
          <nav aria-label="Sobre o site" className="flex flex-wrap gap-x-4 gap-y-3">
            {pages.map(({ path, title }) => (
              <Link key={path} href={path} className="link text-muted">
                {title}
              </Link>
            ))}
          </nav>
        </footer>
      </body>
    </html>
  );
}
