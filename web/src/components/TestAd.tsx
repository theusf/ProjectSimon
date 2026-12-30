"use client";

import { useEffect, useId } from "react";

type Slot = { addService: (service: unknown) => Slot };
type Googletag = {
  cmd: { push: (run: () => void) => void };
  defineSlot: (unit: string, size: number[], id: string) => Slot | null;
  destroySlots: (slots: Slot[]) => void;
  display: (slot: Slot) => void;
  enableServices: () => void;
  pubads: () => { setPrivacySettings: (settings: { nonPersonalizedAds: boolean }) => void };
};

// Bloco público de exemplo do Google: não pertence a nenhuma conta e não rende nada.
const unit = "/6355419/Travel/Europe";
const script = "https://securepubads.g.doubleclick.net/tag/js/gpt.js";

function load() {
  const page = window as unknown as { googletag?: Googletag };
  if (!page.googletag) {
    page.googletag = { cmd: [] as unknown } as Googletag;
    page.googletag.cmd.push(() => {
      tag().pubads().setPrivacySettings({ nonPersonalizedAds: true });
      tag().enableServices();
    });
    document.head.append(
      Object.assign(document.createElement("script"), { src: script, async: true }),
    );
  }
  const tag = () => page.googletag as Googletag;
  return tag;
}

// Só pede o anúncio na tela em que ele aparece: `query` repete o ponto de corte do espaço em WithAds.
export function TestAd({ size, query }: { size: [number, number]; query: string }) {
  const id = `anuncio-${useId()}`;
  const [width, height] = size;

  useEffect(() => {
    if (!window.matchMedia(query).matches) return;
    const tag = load();
    let slot: Slot | null = null;
    let gone = false;
    tag().cmd.push(() => {
      if (gone) return;
      slot = tag().defineSlot(unit, [width, height], id)?.addService(tag().pubads()) ?? null;
      if (slot) tag().display(slot);
    });
    return () => {
      gone = true;
      tag().cmd.push(() => slot && tag().destroySlots([slot]));
    };
  }, [id, width, height, query]);

  return <div id={id} style={{ width, height }} />;
}
