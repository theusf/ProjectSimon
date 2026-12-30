import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// Fairly OddFont, de Aryel Filipe: logo e links das cidades.
const fairly = localFont({ src: "../fonts/fairlyoddfont.woff2", variable: "--font-fairly" });

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: "Padrinho: ONGs de animais em Campinas e região", template: "%s | Padrinho" },
  description:
    "Encontre ONGs de proteção animal em Campinas e região, com endereço, site e redes sociais.",
  openGraph: {
    siteName: "Padrinho",
    locale: "pt_BR",
    type: "website",
    url: "./",
    // Prévia do link no LinkedIn, WhatsApp etc. Ao trocar a imagem, mude o nome: eles guardam a antiga.
    images: {
      url: "/compartilhar.jpg",
      width: 1200,
      height: 630,
      alt: "Padrinho: encontre e ajude uma ONG perto de você. Um gatinho olha para um cachorrinho sorrindo.",
    },
  },
  twitter: { card: "summary_large_image" },
  robots: siteUrl ? undefined : { index: false },
};
// Conta as visitas no Cloudflare, sem cookies. Só a produção define o código, que é público.
const analytics = process.env.NEXT_PUBLIC_ANALYTICS_TOKEN;

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-theme="light" className={`light ${fairly.variable}`}>
      <body className="bg-white text-foreground">
        <header className="border-b">
          <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 font-semibold">
            <Link href="/">
              <Logo className="text-3xl" />
            </Link>
            <div className="flex gap-4 text-sm uppercase sm:gap-6">
              <Link href="/blog" className="link font-extrabold text-accent-foreground">
                Blog
              </Link>
              <Link href="/apoie" className="link font-extrabold text-accent-foreground">
                Apoie o projeto
              </Link>
            </div>
            {/* "SOU ONG" (link para /painel, com OngIcon) volta quando o banco aceitar o Cloudflare. */}
          </nav>
        </header>
        <main className="mx-auto max-w-7xl p-4">{children}</main>
        <Footer />
        {/* spa: false conta só a abertura do site, e não cada busca. */}
        {analytics && (
          <script
            type="module"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: analytics, spa: false })}
          />
        )}
      </body>
    </html>
  );
}
