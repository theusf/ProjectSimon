import Link from "next/link";
import { Suspense } from "react";
import { Directory, DirectoryView } from "@/components/Directory";
import { listCities, listOngs } from "@/lib/ongs";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const props = {
    ongs: await listOngs(),
    locate: true, // a busca perto da pessoa começa ao abrir o site
    title: "Encontre e ajude uma ONG perto de você",
  };
  const cities = await listCities();
  return (
    <>
      <Suspense fallback={<DirectoryView {...props} params={{}} />}>
        <Directory {...props} />
      </Suspense>
      <nav aria-label="Cidades" className="mt-8 flex flex-wrap gap-4">
        {cities.map((city) => (
          <Link key={city.slug} href={`/${city.slug}`} className="link">
            ONGs de animais em {city.name}
          </Link>
        ))}
      </nav>
    </>
  );
}
