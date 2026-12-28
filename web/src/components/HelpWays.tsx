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

export function HelpWays({ ways }: { ways: HelpWay[] }) {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-3">
      {helpWays
        .filter((way) => ways.includes(way))
        .map((way) => {
          const Icon = icons[way];
          return (
            <li key={way} className="flex items-center gap-2">
              <Icon className="size-5 text-accent-strong" />
              {helpLabels[way]}
            </li>
          );
        })}
    </ul>
  );
}
