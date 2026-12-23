import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Simon",
  description: "Apadrinhe animais por meio de ONGs perto de você",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-theme="light" className="light">
      <body className={`${inter.className} bg-background text-foreground`}>
        <main className="mx-auto max-w-md px-4 pt-6 pb-24">{children}</main>
        <nav className="fixed inset-x-0 bottom-0 flex justify-around border-t bg-background p-4">
          <Link href="/">ONGs perto</Link>
          <Link href="/ongs/nova">Sou uma ONG</Link>
        </nav>
      </body>
    </html>
  );
}
