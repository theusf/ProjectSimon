import Link from "next/link";
import { baitArea } from "@/lib/bait";
import { listCities } from "@/lib/ongs";
import { pages } from "@/lib/pages";
import { regionPath } from "@/lib/region";
import { Logo } from "./Logo";

const groups = [...new Set(pages.map((page) => page.group))];

type Props = {
  title: string;
  links: { path: string; title: string }[];
  className?: string;
  listClass?: string;
};

function FooterNav({ title, links, className = "", listClass = "" }: Props) {
  return (
    <nav aria-label={title} className={className}>
      <h2 className="mb-3 font-semibold">{title}</h2>
      <ul className={`grid gap-x-4 gap-y-2.5 ${listClass}`}>
        {links.map(({ path, title }) => (
          <li key={path}>
            <Link href={path} className="link">
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export async function Footer() {
  // A área da ONG abre com o site no ar: sem banco, o rodapé fica sem as cidades, mas a página abre.
  const cities = await listCities().catch(() => []);
  return (
    <footer className="mt-8 border-t text-sm">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-8 md:grid-cols-4 lg:grid-cols-[1.1fr_0.7fr_0.8fr_3fr]">
        <Link href="/" className="max-md:col-span-full md:max-lg:col-span-2">
          <Logo className="text-3xl" />
        </Link>
        {groups.map((group) => (
          <FooterNav
            key={group}
            title={group}
            links={pages.filter((page) => page.group === group)}
          />
        ))}
        {cities.length > 0 && (
          <FooterNav
            title="ONGs de animais em"
            links={[
              ...cities.map(({ slug, name }) => ({ path: `/${slug}`, title: name })),
              { path: regionPath, title: "Toda a região" },
            ]}
            className="max-lg:col-span-full"
            listClass="grid-cols-2 font-brand md:grid-cols-3"
          />
        )}
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-wrap items-baseline justify-between gap-x-8 gap-y-2 px-4 py-5 text-muted">
          <p>© 2026 Padrinho. Todos os direitos reservados.</p>
          <p className="text-xs">Nomes, logos e fotos das ONGs pertencem a cada uma delas.</p>
        </div>
      </div>
      {/* Isca, invisível para pessoas (worker.js). Sem texto, porque o Google pune texto escondido. */}
      {/* biome-ignore lint/a11y/useAnchorContent: "hidden" já esconde o link dos leitores de tela. */}
      <a href={baitArea} rel="nofollow" hidden />
    </footer>
  );
}
