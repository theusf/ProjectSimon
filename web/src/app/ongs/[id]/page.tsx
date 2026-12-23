import { Button, Card } from "@heroui/react";
import { notFound } from "next/navigation";
import { CrownIcon } from "@/components/CrownIcon";
import { findOng } from "@/lib/ongs";

export default async function OngPage({ params }: PageProps<"/ongs/[id]">) {
  const result = await findOng((await params).id);
  if (!result) notFound();
  const { ong, animals } = result;

  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-bold text-2xl">{ong.tradeName}</h1>
      <p>{ong.description}</p>
      <a className="underline" href={`https://wa.me/55${ong.whatsapp}`}>
        Falar no WhatsApp
      </a>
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
            <Card.Title>{animal.name}</Card.Title>
            <Card.Description>{animal.description}</Card.Description>
          </Card.Header>
        </Card>
      ))}
    </div>
  );
}
