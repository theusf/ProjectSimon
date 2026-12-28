import { Suspense } from "react";
import { Directory, DirectoryView } from "@/components/Directory";
import { listCities, listOngs } from "@/lib/ongs";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const props = {
    ongs: await listOngs(),
    cities: await listCities(),
    locate: true, // a busca perto da pessoa começa ao abrir o site
    title: "Encontre e ajude uma ONG perto de você",
  };
  return (
    <Suspense fallback={<DirectoryView {...props} params={{}} />}>
      <Directory {...props} />
    </Suspense>
  );
}
