import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CrownIcon } from "@/components/CrownIcon";
import { HeartIcon, HomeIcon, MegaphoneIcon, RepeatIcon } from "@/components/Icons";
import { showForOngs } from "@/lib/pages";
import { contactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Para ONGs de animais de Campinas e região",
  description:
    "Uma página para ONGs de Campinas e região receberem apoio mensal, sem precisar manter um site. Em preparação: demonstre interesse.",
  alternates: { canonical: "/para-ongs" },
};

const services = [
  {
    icon: HomeIcon,
    title: "Página própria",
    text: "Com a história, as fotos e as formas de ajudar da sua ONG. Nós criamos e mantemos a página.",
  },
  {
    icon: RepeatIcon,
    title: "Apoio mensal",
    text: "O padrinho escolhe um valor e contribui todo mês. Nós cuidamos da cobrança.",
  },
  {
    icon: MegaphoneIcon,
    title: "Divulgação",
    text: "Sua ONG aparece para quem busca em Campinas e região, e o link da página pode ser usado nas suas redes sociais.",
  },
];

const steps = [
  "Você envia um e-mail com o nome e a cidade da ONG.",
  "Nós apresentamos a página e esclarecemos as dúvidas.",
  "Se a ONG concordar com as condições, ativamos o apadrinhamento assim que ele estiver disponível.",
];

const questions = [
  {
    question: "Já está funcionando?",
    answer:
      "A busca de ONGs, sim. O apadrinhamento está em preparação, e as primeiras ONGs participantes vão ajudar a definir como ele será.",
  },
  {
    question: "Quanto custa?",
    answer:
      "Demonstrar interesse é gratuito e não gera compromisso. O preço do serviço ainda não foi definido e será informado antes de qualquer decisão.",
  },
  {
    question: "Quanto a minha ONG vai receber?",
    answer:
      "O valor depende do número de padrinhos e das contribuições de cada um, por isso não é possível garantir uma quantia.",
  },
  {
    question: "Minha ONG já aparece no Padrinho. O que muda?",
    answer:
      "Nada muda sem a sua autorização. A presença na busca continua gratuita, e o apadrinhamento só é ativado se a ONG concordar.",
  },
];

const message = `mailto:${contactEmail}?subject=${encodeURIComponent("Quero participar do Padrinho")}&body=${encodeURIComponent(
  "Olá! Quero saber mais sobre o apadrinhamento.\n\nNome da ONG:\nCidade:\nInstagram ou site:\nMeu nome:\nWhatsApp (opcional):\n",
)}`;

// Sem CONTACT_EMAIL não há para onde escrever, e o botão some.
const Join = () =>
  contactEmail && (
    <div className="flex flex-col items-start gap-2">
      <a href={message} className="button button--primary button--lg">
        Quero participar
      </a>
      <p className="text-muted text-sm">
        Ou escreva para <span className="break-words">{contactEmail}</span>
      </p>
    </div>
  );

// Só um desenho de como a página pode ficar: nada aqui é clicável.
const Example = () => (
  <figure className="flex flex-col gap-3">
    <div
      role="img"
      aria-label="Exemplo de página: escolha entre R$ 20, R$ 40 ou R$ 80 por mês e o botão Apadrinhar"
      className="flex flex-col gap-4 rounded-2xl border p-6"
    >
      {/* biome-ignore lint/performance/noImgElement: já está no tamanho certo */}
      <img
        src="/apoie.webp"
        alt=""
        width={1344}
        height={740}
        className="aspect-video w-full rounded-xl object-cover"
      />
      <p className="font-semibold text-xl">Nome da sua ONG</p>
      <div className="grid grid-cols-3 gap-2 text-center">
        {[20, 40, 80].map((value) => (
          <span
            key={value}
            className={`rounded-xl border py-2 ${value === 40 ? "border-accent-strong font-semibold text-accent-strong" : ""}`}
          >
            R$ {value}
          </span>
        ))}
      </div>
      <span className="flex items-center justify-center gap-2 rounded-xl bg-accent py-2.5 font-semibold text-accent-foreground">
        Apadrinhar todo mês <CrownIcon variant="contorno" />
      </span>
    </div>
    <figcaption className="text-center text-muted text-sm">
      Exemplo de como a página pode ficar
    </figcaption>
  </figure>
);

export default function ForOngs() {
  if (!showForOngs) notFound();
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-14 py-4 md:py-8">
      <section className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col items-start gap-5">
          <span className="chip chip--lg chip--accent chip--soft">
            Em preparação para Campinas e região
          </span>
          <h1 className="text-balance font-bold text-3xl md:text-4xl">
            Você cuida dos animais. <span className="block">Nós cuidamos dos padrinhos.</span>
          </h1>
          <p className="text-lg">
            Uma página para a sua ONG receber apoio mensal, sem precisar manter um site.
          </p>
          <Join />
        </div>
        <Example />
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="typography--h3">O que oferecemos</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {services.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col gap-2 rounded-2xl border p-6">
              <Icon className="size-7 text-accent-strong" />
              <h3 className="font-semibold text-lg">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="typography--h3">Como participar</h2>
        <ol className="grid gap-4 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <li key={step} className="flex gap-3">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent font-semibold text-accent-foreground"
              >
                {i + 1}
              </span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="typography--h3">Perguntas frequentes</h2>
        <dl className="grid gap-x-12 gap-y-6 md:grid-cols-2">
          {questions.map(({ question, answer }) => (
            <div key={question} className="flex flex-col gap-1">
              <dt className="font-semibold">{question}</dt>
              <dd>{answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      {contactEmail && (
        <section className="flex flex-col items-start gap-4 rounded-2xl border p-6 md:p-8">
          <HeartIcon className="size-8 text-accent-strong" />
          <h2 className="typography--h3">Sua ONG quer participar?</h2>
          <Join />
        </section>
      )}
    </div>
  );
}
