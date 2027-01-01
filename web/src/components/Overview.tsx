import type { ReactNode } from "react";
import type { compareSince } from "@/lib/compare";
import { DotStrip } from "./DotStrip";
import { CalendarIcon, PinIcon } from "./Icons";

type Comparison = NonNullable<ReturnType<typeof compareSince>>;
type Props = { slug: string; distance: Comparison | null; since: Comparison | null };

function Chart(props: { icon: ReactNode; title: string; slug: string; data: Comparison }) {
  const { value, ...strip } = props.data;
  return (
    <div className="min-w-0 flex-1 basis-60">
      <p className="flex items-center gap-2 text-muted text-sm">
        {props.icon}
        {props.title}
      </p>
      <p className="font-semibold text-xl">{value}</p>
      <DotStrip {...strip} current={props.slug} />
    </div>
  );
}

// Compara a ONG com as outras da página, só com os dados que ela publicou.
export function Overview({ slug, distance, since }: Props) {
  const icon = "size-5 text-accent-strong";
  return (
    <div className="flex flex-wrap gap-x-10 gap-y-4">
      {distance && (
        <div data-clarity-mask="true" className="min-w-0 flex-1 basis-60">
          <Chart
            icon={<PinIcon className={icon} />}
            title="Distância"
            slug={slug}
            data={distance}
          />
        </div>
      )}
      {since && (
        <Chart
          icon={<CalendarIcon className={icon} />}
          title="Tempo de atuação"
          slug={slug}
          data={since}
        />
      )}
    </div>
  );
}
