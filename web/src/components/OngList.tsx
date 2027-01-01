import type { MouseEvent } from "react";
import type { searchOngs } from "@/lib/search";
import { formatKm } from "@/lib/text";
import { OngLogo } from "./OngLogo";
import { ShareButton } from "./ShareButton";

type Props = {
  ongs: ReturnType<typeof searchOngs>;
  current: string;
  onOpen: (slug: string) => void;
};

export function OngList({ ongs, current, onOpen }: Props) {
  function open(event: MouseEvent, slug: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    onOpen(slug);
  }

  return (
    <div className="min-h-0 [scrollbar-width:thin] md:overflow-y-auto">
      <ul>
        {ongs.map((ong) => (
          <li
            key={ong.slug}
            className="flex items-center border-b pr-2 has-aria-[current]:rounded-xl has-aria-[current]:border has-aria-[current]:border-accent has-aria-[current]:bg-accent-soft"
          >
            <a
              href={`/ongs/${ong.slug}`}
              onClick={(event) => open(event, ong.slug)}
              aria-current={ong.slug === current ? "true" : undefined}
              className="flex min-w-0 flex-1 items-center gap-3 p-4 pr-2"
            >
              <OngLogo name={ong.name} src={ong.logo} />
              <span>
                <b className="font-semibold">{ong.name}</b>
                <span className="block text-muted text-sm">
                  {[ong.district, ong.city].filter(Boolean).join(", ")}
                  {ong.km !== null && <span data-clarity-mask="true"> · {formatKm(ong.km)}</span>}
                </span>
              </span>
            </a>
            <ShareButton title={ong.name} path={`/ongs/${ong.slug}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
