import { Button, Card } from "@heroui/react";
import type { findOng } from "@/lib/ongs";
import { speciesLabels } from "@/lib/species";
import { CrownIcon } from "./CrownIcon";

export function OngDetail({ ong, animals }: NonNullable<Awaited<ReturnType<typeof findOng>>>) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border p-6">
      <h1 className="font-bold text-2xl">{ong.tradeName}</h1>
      <p>{ong.description}</p>
      {ong.whatsapp && (
        <a className="underline" href={`https://wa.me/55${ong.whatsapp}`}>
          Falar no WhatsApp
        </a>
      )}
      <p className="text-sm">
        O apadrinhamento é uma doação para a ONG. A escolha do animal é simbólica, e a plataforma
        retém uma taxa.
      </p>
      <Button isDisabled fullWidth>
        Apadrinhar <CrownIcon />
        (em breve)
      </Button>
      {animals.map((animal) => (
        <Card key={animal.id}>
          <Card.Header>
            <Card.Title>
              {animal.name} · {speciesLabels[animal.species]}
            </Card.Title>
            <Card.Description>{animal.description}</Card.Description>
          </Card.Header>
        </Card>
      ))}
    </div>
  );
}
