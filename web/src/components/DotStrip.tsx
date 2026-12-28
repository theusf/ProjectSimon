"use client";

import { type PointerEvent, useState } from "react";

export type Dot = { slug: string; label: string; position: number }; // position: 0 a 100
type Props = { dots: Dot[]; current: string; caption: string; from: string; to: string };

const REACH = 14; // px: distância máxima do ponteiro até a bolinha

// Uma bolinha por ONG, a atual em verde. O ponteiro mostra o nome das outras.
export function DotStrip({ dots, current, caption, from, to }: Props) {
  const [active, setActive] = useState<Dot>();

  function find(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const gap = (dot: Dot) => Math.abs(box.left + (box.width * dot.position) / 100 - event.clientX);
    const nearest = dots.reduce((a, b) => (gap(b) < gap(a) ? b : a));
    setActive(gap(nearest) <= REACH ? nearest : undefined);
  }

  return (
    <>
      <p className="min-h-5 text-muted text-sm">{active?.label ?? caption}</p>
      {dots.length > 1 && (
        <div aria-hidden="true" className="px-2 text-muted text-xs">
          <div
            onPointerMove={find}
            onPointerDown={find}
            onPointerLeave={() => setActive(undefined)}
            className="relative h-8 border-b"
          >
            {dots.map((dot) => (
              <span
                key={dot.slug}
                style={{ left: `${dot.position}%` }}
                className={`absolute -translate-x-1/2 rounded-full ring-2 ring-white ${
                  dot.slug === current
                    ? "bottom-1 z-10 size-4 bg-accent-strong"
                    : `bottom-1.5 size-2.5 ${dot === active ? "bg-foreground" : "bg-neutral-400"}`
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between pt-1">
            <span>{from}</span>
            <span>{to}</span>
          </div>
        </div>
      )}
    </>
  );
}
