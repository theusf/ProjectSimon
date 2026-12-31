import { listOngs } from "./ongs";
import { slugify } from "./text";

export const regionPath = "/regiao-metropolitana-de-campinas";

// As 20 cidades da Região Metropolitana de Campinas (RMC).
const regionCities = [
  "Americana",
  "Artur Nogueira",
  "Campinas",
  "Cosmópolis",
  "Engenheiro Coelho",
  "Holambra",
  "Hortolândia",
  "Indaiatuba",
  "Itatiba",
  "Jaguariúna",
  "Monte Mor",
  "Morungaba",
  "Nova Odessa",
  "Paulínia",
  "Pedreira",
  "Santa Bárbara d'Oeste",
  "Santo Antônio de Posse",
  "Sumaré",
  "Valinhos",
  "Vinhedo",
];

export async function loadRegion() {
  const ongs = await listOngs();
  const cities = regionCities.map((name) => {
    const slug = slugify(name);
    return { name, slug, ongs: ongs.filter((ong) => slugify(ong.city) === slug) };
  });
  const covered = cities.filter((city) => city.ongs.length > 0);
  return {
    covered,
    missing: cities.filter((city) => city.ongs.length === 0).map((city) => city.name),
    ongs: covered.flatMap((city) => city.ongs),
    total: cities.length,
  };
}

// As páginas públicas são geradas a cada publicação: é a data em que a lista foi lida.
export const listDate = () =>
  new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "America/Sao_Paulo" }).format(
    new Date(),
  );
