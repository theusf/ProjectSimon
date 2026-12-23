// Fundo verde: funciona com logo claro ou colorido e com a inicial quando não há logo.
export function OngLogo({ name, src }: { name: string; src?: string | null }) {
  return (
    <span
      aria-hidden="true"
      className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-green-800 font-bold text-2xl text-white"
    >
      {src ? (
        // biome-ignore lint/performance/noImgElement: a imagem fica no site da ONG
        <img
          src={src}
          alt=""
          referrerPolicy="no-referrer"
          className="size-full object-contain p-1"
        />
      ) : (
        name[0]
      )}
    </span>
  );
}
