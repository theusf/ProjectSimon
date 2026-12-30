// Fundo branco: o link do logo deve ser a versão colorida, não a branca.
export function OngLogo({ name, src }: { name: string; src?: string | null }) {
  return (
    <span
      aria-hidden="true"
      className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-lg border bg-white font-semibold text-2xl text-muted shadow-sm"
    >
      {src ? (
        // biome-ignore lint/performance/noImgElement: a imagem fica no site da ONG
        <img
          src={src}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="size-full object-contain p-1"
        />
      ) : (
        name[0]
      )}
    </span>
  );
}
