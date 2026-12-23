import { notFound } from "next/navigation";
import { OngDetail } from "@/components/OngDetail";
import { findOng } from "@/lib/ongs";

export default async function OngPage({ params }: PageProps<"/ongs/[id]">) {
  const result = await findOng((await params).id);
  if (!result) notFound();
  return <OngDetail {...result} />;
}
