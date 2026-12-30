import type { Metadata } from "next";
import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { Logo } from "@/components/Logo";
import { QrCode } from "@/components/QrCode";
import { TextPage } from "@/components/TextPage";
import { pixCode, pixKey } from "@/lib/pix";

export const metadata: Metadata = {
  title: "Apoie o projeto",
  description:
    "Ajude a pagar o domínio e o registro da marca do Padrinho, um site gratuito para encontrar ONGs de animais.",
  alternates: { canonical: "/apoie" },
};

export default function Support() {
  return (
    <TextPage title="Apoie o projeto">
      {/* Foto livre do Unsplash, a mesma da imagem de compartilhamento. */}
      <div className="relative">
        {/* biome-ignore lint/performance/noImgElement: já está no tamanho certo */}
        <img
          src="/apoie.webp"
          alt="Um gatinho olha para um cachorrinho sorrindo"
          width={1344}
          height={700}
          className="h-auto w-full rounded-xl"
        />
        <Logo className="absolute top-4 left-4 text-2xl text-white sm:top-8 sm:left-8 sm:text-5xl" />
      </div>
      <p>
        O Padrinho é gratuito e independente. Se ele ajudou você, dá para contribuir com qualquer
        valor para pagar o domínio e o registro da marca no INPI.
      </p>
      <p>
        <strong>Este dinheiro é para o projeto, não para as ONGs nem para os animais.</strong> Para
        ajudar uma ONG, doe direto para ela:{" "}
        <Link href="/" className="link text-accent-strong">
          encontre uma perto de você
        </Link>
        .
      </p>
      <h2>Pix</h2>
      <div className="flex flex-col items-center gap-4 text-center">
        <QrCode text={pixCode(pixKey)} label="QR code do Pix para apoiar o projeto" />
        <p className="break-all">{pixKey}</p>
        <CopyButton text={pixKey} label="Copiar chave Pix" />
      </div>
      <p className="text-muted text-sm">Seu apoio é voluntário.</p>
    </TextPage>
  );
}
