export type Near = { lat: string; lng: string };

// ~100 m de precisão: suficiente para a busca e expõe menos a localização se o link for compartilhado.
const round = ({ coords }: GeolocationPosition): Near => ({
  lat: coords.latitude.toFixed(3),
  lng: coords.longitude.toFixed(3),
});

// Na primeira vez, o navegador pede a permissão aqui.
export const locate = () =>
  new Promise<Near>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition((position) => resolve(round(position)), reject, {
      timeout: 10_000,
      maximumAge: 60_000,
    });
  });

async function permission() {
  try {
    return (await navigator.permissions.query({ name: "geolocation" })).state;
  } catch {
    return "prompt"; // Navegador antigo: só dá para saber perguntando.
  }
}

export const isAllowed = async () => (await permission()) === "granted";

const ASKED = "localizacao-pedida";

// Localiza ao abrir o site. Quem negou ou ignorou o pedido não é perguntado de novo.
export async function locateOnArrival(): Promise<Near | null> {
  try {
    const state = await permission();
    if (state === "denied" || (state === "prompt" && localStorage.getItem(ASKED))) return null;
    localStorage.setItem(ASKED, "1");
    const near = await locate();
    localStorage.removeItem(ASKED);
    return near;
  } catch {
    return null; // Sem localização, a lista completa continua na tela.
  }
}
