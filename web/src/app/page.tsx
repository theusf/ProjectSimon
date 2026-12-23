import { Card } from "@heroui/react";
import Link from "next/link";
import { NearMeButton } from "@/components/NearMeButton";
import { findOngs } from "@/lib/ongs";

export const dynamic = "force-dynamic";

export default async function Home({ searchParams }: PageProps<"/">) {
  const params = await searchParams;
  const lat = Number(params.lat);
  const lng = Number(params.lng);
  const near =
    params.lat && params.lng && Math.abs(lat) <= 90 && Math.abs(lng) <= 180
      ? { lat, lng }
      : undefined;
  const ongs = await findOngs(near);

  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-bold text-2xl">{near ? "ONGs perto de você" : "ONGs"}</h1>
      <NearMeButton />
      {ongs.length === 0 && <p>Nenhuma ONG encontrada.</p>}
      {ongs.map((ong) => (
        <Link key={ong.id} href={`/ongs/${ong.id}`}>
          <Card>
            <Card.Header>
              <Card.Title>{ong.name}</Card.Title>
              <Card.Description>
                {ong.district}, {ong.city}
                {ong.km !== null && ` · ${ong.km.toFixed(1)} km`}
              </Card.Description>
            </Card.Header>
          </Card>
        </Link>
      ))}
    </div>
  );
}
