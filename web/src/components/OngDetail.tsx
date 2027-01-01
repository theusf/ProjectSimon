import type { ComponentType, ReactNode } from "react";
import { compareDistance, compareSince, type Peer } from "@/lib/compare";
import { contactUrl, instagramUrl, whatsappUrl } from "@/lib/links";
import type { PublicOng } from "@/lib/ongs";
import { speciesLabels } from "@/lib/species";
import { formatKm } from "@/lib/text";
import { CrownIcon } from "./CrownIcon";
import { Description } from "./Description";
import { HelpWays } from "./HelpWays";
import { ChatIcon, ClockIcon, DocumentIcon, GlobeIcon, InstagramIcon, PinIcon } from "./Icons";
import { OngLogo } from "./OngLogo";
import { Overview } from "./Overview";
import { ShareButton } from "./ShareButton";

// `peers`: as ONGs com que esta é comparada nos gráficos.
type Props = { ong: PublicOng; peers: Peer[]; km?: number | null; heading?: "h1" | "h2" };

type BoxProps = { title?: string; heading?: "h2" | "h3"; children: ReactNode };

function Box({ title, heading: Heading = "h3", children }: BoxProps) {
  return (
    <section className="flex flex-col gap-3 rounded-2xl border p-6">
      {title && <Heading className="typography--h5">{title}</Heading>}
      {children}
    </section>
  );
}

const Tag = ({ children }: { children: ReactNode }) => (
  <span className="chip chip--lg chip--accent chip--soft">{children}</span>
);

type InfoProps = {
  icon: ComponentType<{ className?: string }>;
  label: string;
  children: ReactNode;
};

const Info = ({ icon: Icon, label, children }: InfoProps) => (
  <div className="flex gap-3">
    <Icon className="mt-0.5 size-5 text-accent-strong" />
    <div className="min-w-0">
      <dt className="text-muted text-sm">{label}</dt>
      <dd className="break-words">{children}</dd>
    </div>
  </div>
);

const External = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener" className="link link--accent">
    {children}
  </a>
);

// Capa padrão por baixo da foto: aparece se a ONG não tem foto ou se o link dela quebrar.
// Só a página da ONG tem pressa: na busca, o celular nem mostra a capa.
type CoverProps = { src?: string | null; name: string; eager: boolean };

const Cover = ({ src, name, eager }: CoverProps) => (
  <div className="relative flex aspect-video w-full items-center justify-around overflow-hidden rounded-xl bg-neutral-50 text-neutral-500/20 md:aspect-[5/2]">
    {["-rotate-12", "rotate-12", "-rotate-12"].map((tilt, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: lista fixa
      <CrownIcon key={i} className={`size-1/4 ${tilt}`} />
    ))}
    {src && (
      // biome-ignore lint/performance/noImgElement: a imagem fica no site da ONG
      <img
        src={src}
        alt={`Foto de capa: ${name}`}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        referrerPolicy="no-referrer"
        className="absolute inset-0 size-full object-cover"
      />
    )}
  </div>
);

export function OngDetail({ ong, peers, km, heading: Heading = "h2" }: Props) {
  const { animals, district, city, helpWays } = ong;
  const section = Heading === "h1" ? "h2" : "h3";
  const distance = compareDistance(peers, ong.slug);
  const since = compareSince(peers, ong.slug);
  const address = [ong.street, district, city, ong.state].filter(Boolean).join(", ");
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div className="flex flex-col gap-4">
      <Box>
        <Cover src={ong.photo} name={ong.name} eager={Heading === "h1"} />
        <div className="flex items-center gap-4">
          <OngLogo name={ong.name} src={ong.logo} />
          <Heading className="typography--h3">{ong.name}</Heading>
          <ShareButton title={ong.name} path={`/ongs/${ong.slug}`} className="ml-auto" />
        </div>
        <div className="flex flex-wrap gap-2">
          <Tag>{[district, city].filter(Boolean).join(", ")}</Tag>
          {km != null && (
            <span data-clarity-mask="true">
              <Tag>{formatKm(km)} de você</Tag>
            </span>
          )}
          {ong.since && <Tag>Desde {ong.since}</Tag>}
        </div>
        {ong.description && <Description text={ong.description} />}
      </Box>

      {helpWays.length > 0 && (
        <Box heading={section} title="Como ajudar">
          <HelpWays ways={helpWays} href={contactUrl(ong)} />
        </Box>
      )}

      {(distance || since) && (
        <Box heading={section} title="Visão geral">
          <Overview slug={ong.slug} distance={distance} since={since} />
        </Box>
      )}

      <Box heading={section} title="Sobre a ONG">
        <dl className="flex flex-col gap-4">
          <Info icon={PinIcon} label="Endereço">
            {address}
            <br />
            <External href={map}>Ver no mapa</External>
          </Info>
          {ong.visitInfo && (
            <Info icon={ClockIcon} label="Quando visitar">
              {ong.visitInfo}
            </Info>
          )}
          {ong.website && (
            <Info icon={GlobeIcon} label="Site">
              <External href={ong.website}>{new URL(ong.website).hostname}</External>
            </Info>
          )}
          {ong.instagram && (
            <Info icon={InstagramIcon} label="Instagram">
              <External href={instagramUrl(ong.instagram)}>@{ong.instagram}</External>
            </Info>
          )}
          {ong.whatsapp && (
            <Info icon={ChatIcon} label="WhatsApp">
              <External href={whatsappUrl(ong.whatsapp)}>Conversar</External>
            </Info>
          )}
          {ong.cnpj && (
            <Info icon={DocumentIcon} label="CNPJ">
              {ong.cnpj.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5")}
            </Info>
          )}
        </dl>
      </Box>

      {animals.length > 0 && (
        <Box heading={section} title="Quem você quer apadrinhar?">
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
    </div>
  );
}
