import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { CrownIcon } from "@/components/CrownIcon";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apadrinhe.me",
  description: "Apadrinhe animais por meio de ONGs perto de você",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-theme="light" className="light">
      <body className="bg-white text-neutral-900">
        <header className="border-b">
          <nav className="mx-auto flex max-w-6xl items-center justify-between p-4 font-semibold">
            <Link href="/" className="flex items-center gap-2 text-xl">
              <CrownIcon className="text-amber-500" /> Apadrinhe.me
            </Link>
            <Link href="/ongs/nova">Sou uma ONG</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-6xl p-4">{children}</main>
      </body>
    </html>
  );
}
