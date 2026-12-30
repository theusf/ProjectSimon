import type { ComponentType } from "react";
import { type HelpWay, helpLabels, helpWays } from "@/lib/help";
import {
  BagIcon,
  BowlIcon,
  CardIcon,
  HeartIcon,
  HomeIcon,
  MegaphoneIcon,
  PawIcon,
  RepeatIcon,
  TicketIcon,
  VolunteerIcon,
} from "./Icons";

const icons: Record<HelpWay, ComponentType<{ className?: string }>> = {
  adopt: PawIcon,
  foster: HomeIcon,
  volunteer: VolunteerIcon,
  donate: HeartIcon,
  supplies: BowlIcon,
  monthly: RepeatIcon,
  member: CardIcon,
  shop: BagIcon,
  events: TicketIcon,
  spread: MegaphoneIcon,
};

// `href`: para onde os itens levam. Sem ele, são só texto.
type Props = { ways: HelpWay[]; href: string | null };

export function HelpWays({ ways, href }: Props) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-3">
      {helpWays
        .filter((way) => ways.includes(way))
        .map((way) => {
          const Icon = icons[way];
          const item = (
            <>
              <Icon className="size-5 text-accent-strong" />
              {helpLabels[way]}
            </>
          );
          return (
            <li key={way} className="flex">
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener"
                  className="flex items-center gap-2 hover:text-accent-strong hover:underline"
                >
                  {item}
                </a>
              ) : (
                <span className="flex items-center gap-2">{item}</span>
              )}
            </li>
          );
        })}
    </ul>
  );
}
