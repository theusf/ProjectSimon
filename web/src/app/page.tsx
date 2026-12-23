import Link from "next/link";
import { NearMeButton } from "@/components/NearMeButton";
import { OngDetail } from "@/components/OngDetail";
import { findOng, findOngs } from "@/lib/ongs";

export const dynamic = "force-dynamic";

export default async function Home({ searchParams }: PageProps<"/">) {
  const params = await searchParams;
  const text = (name: string) => {
    const value = params[name];
    return typeof value === "string" ? value.slice(0, 80) : "";
  };
  const lat = Number(text("lat"));
  const lng = Number(text("lng"));
  const near =
    text("lat") && text("lng") && Math.abs(lat) <= 90 && Math.abs(lng) <= 180
      ? { lat, lng }
      : undefined;
  const ongs = await findOngs(near, text("q"), text("where"));
  const selected = text("ong");
  const result = await findOng(selected || (ongs[0]?.id ?? ""));
  const link = (id: string) => ({
    query: { q: text("q"), where: text("where"), lat: text("lat"), lng: text("lng"), ong: id },
  });

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-center font-bold text-2xl">Ajude todo mês uma ONG perto de você.</h1>
      <NearMeButton />
      <form className="mx-auto flex w-full max-w-3xl flex-wrap gap-0.5 overflow-hidden rounded-3xl">
        {near && <input type="hidden" name="lat" value={lat} />}
        {near && <input type="hidden" name="lng" value={lng} />}
        <input
          name="q"
          defaultValue={text("q")}
          aria-label="Nome da ONG"
          placeholder="Encontre uma ONG"
          className="min-w-0 flex-1 basis-56 bg-neutral-100 px-5 py-3"
        />
        <input
          name="where"
          defaultValue={text("where")}
          aria-label="Bairro"
          placeholder="Bairro"
          className="min-w-0 flex-1 basis-56 bg-neutral-100 px-5 py-3"
        />
        <button type="submit" className="bg-green-800 px-5 py-3 font-semibold text-white">
          Buscar
        </button>
      </form>
      {near && <p>ONGs a até 50 km de você, da mais perto para a mais longe.</p>}
      {ongs.length === 0 && <p>Nenhuma ONG encontrada.</p>}
      <div className="grid items-start gap-8 md:grid-cols-[2fr_3fr]">
        <ul className={selected ? "hidden md:block" : ""}>
          {ongs.map((ong) => (
            <li key={ong.id}>
              <Link
                href={link(ong.id)}
                aria-current={ong.id === result?.ong.id ? "true" : undefined}
                className="block border-b p-4 aria-[current]:rounded-xl aria-[current]:border aria-[current]:border-green-800 aria-[current]:bg-green-50"
              >
                <b>{ong.name}</b>
                <br />
                {ong.district}, {ong.city}
                {ong.km !== null && ` · ${ong.km.toFixed(1)} km`}
              </Link>
            </li>
          ))}
        </ul>
        {result && (
          <div className={selected ? "" : "hidden md:block"}>
            {selected && (
              <Link href={link("")} className="mb-3 inline-block underline md:hidden">
                Voltar
              </Link>
            )}
            <OngDetail {...result} />
          </div>
        )}
      </div>
    </div>
  );
}
