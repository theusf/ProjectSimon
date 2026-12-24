import type { ReactNode } from "react";
import type { PublicOng } from "@/lib/ongs";
import { speciesLabels } from "@/lib/species";
import { formatKm } from "@/lib/text";
import { CrownIcon } from "./CrownIcon";
import { OngLogo } from "./OngLogo";
import { SponsorButton } from "./SponsorButton";

type Props = { ong: PublicOng; km?: number | null; heading?: "h1" | "h2" };

function Box({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-2xl border p-6">
      {title && <h3 className="font-semibold text-lg">{title}</h3>}
      {children}
    </section>
  );
}

const Tag = ({ children }: { children: ReactNode }) => (
  <span className="rounded-lg bg-accent-soft px-3 py-1 font-semibold text-accent-soft-foreground text-sm">
    {children}
  </span>
);

const Info = ({ label, children }: { label: string; children: ReactNode }) => (
  <div>
    <dt className="text-muted text-sm">{label}</dt>
    <dd className="break-words">{children}</dd>
  </div>
);

const External = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener nofollow" className="link font-semibold text-accent">
    {children}
  </a>
);

// Capa padrão por baixo da foto: aparece se a ONG não tem foto ou se o link dela quebrar.
const Cover = ({ src }: { src?: string | null }) => (
  <div className="relative flex aspect-video w-full items-center justify-around overflow-hidden rounded-xl bg-neutral-50 text-neutral-500/20 md:aspect-[5/2]">
    {["-rotate-12", "rotate-12", "-rotate-12"].map((tilt, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: lista fixa
      <CrownIcon key={i} className={`size-1/4 ${tilt}`} />
    ))}
    {src && (
      // biome-ignore lint/performance/noImgElement: a imagem fica no site da ONG
      <img
        src={src}
        alt=""
        referrerPolicy="no-referrer"
        className="absolute inset-0 size-full object-cover"
      />
    )}
  </div>
);

export function OngDetail({ ong, km, heading: Heading = "h2" }: Props) {
  const { animals, district, city } = ong;
  const address = [ong.street, district, city, ong.state].filter(Boolean).join(", ");
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div className="flex flex-col gap-4">
      <Box>
        <Cover src={ong.photo} />
        <div className="flex items-center gap-4">
          <OngLogo name={ong.name} src={ong.logo} />
          <Heading className="font-semibold text-2xl">{ong.name}</Heading>
        </div>
        <div className="flex flex-wrap gap-2">
          <Tag>{[district, city].filter(Boolean).join(", ")}</Tag>
          {km != null && <Tag>{formatKm(km)} de você</Tag>}
          {ong.since && <Tag>Desde {ong.since}</Tag>}
        </div>
        {ong.description && <p className="whitespace-pre-line">{ong.description}</p>}
        <SponsorButton />
      </Box>

      <Box title="Sobre a ONG">
        <dl className="grid gap-4 sm:grid-cols-2">
          <Info label="Endereço">
            {address}
            <br />
            <External href={map}>Ver no mapa</External>
          </Info>
          {ong.visitInfo && <Info label="Quando visitar">{ong.visitInfo}</Info>}
          {ong.website && (
            <Info label="Site">
              <External href={ong.website}>{new URL(ong.website).hostname}</External>
            </Info>
          )}
          {ong.instagram && (
            <Info label="Instagram">
              <External href={`https://www.instagram.com/${ong.instagram}/`}>
                @{ong.instagram}
              </External>
            </Info>
          )}
          {ong.whatsapp && (
            <Info label="WhatsApp">
              <External href={`https://wa.me/55${ong.whatsapp}`}>Conversar</External>
            </Info>
          )}
          {ong.cnpj && (
            <Info label="CNPJ">
              {ong.cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5")}
            </Info>
          )}
        </dl>
      </Box>

      {animals.length > 0 && (
        <Box title="Quem você quer apadrinhar?">
          <ul>
            {animals.map((animal) => (
              <li key={animal.id} className="border-t py-3 first:border-t-0">
                <b className="font-semibold">{animal.name}</b> · {speciesLabels[animal.species]}
                {animal.description && <p className="text-muted">{animal.description}</p>}
              </li>
            ))}
          </ul>
        </Box>
      )}

      <Box title="Como seu apadrinhamento ajuda">
        <ul className="flex flex-col gap-1">
          <li>✓ Alimentação e vermífugo</li>
          <li>✓ Vacinas e castração</li>
          <li>✓ Tratamentos veterinários</li>
        </ul>
      </Box>
    </div>
  );
}
