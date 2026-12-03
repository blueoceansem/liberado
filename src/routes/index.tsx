import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight, Globe, Hourglass, ShieldAlert, Check, X, Zap, Clock, Layers, ChevronDown,
  ShieldCheck, Users, Building2, CheckCircle2, XCircle, Menu,
} from "lucide-react";
import logo from "@/assets/liberado-logo.webp.asset.json";
import heroImg from "@/assets/hr-manager-office.jpg.asset.json";
import teamImg from "@/assets/operations-team.jpg.asset.json";
import { Reveal } from "@/components/landing/Reveal";
import { DemoProvider, useDemo } from "@/components/landing/DemoForm";
import { HeroMockup, PersonMockup, BulkMockup, ProfileMockup, AiMockup } from "@/components/landing/Mockups";

const VARIANTS = {
  a: {
    eyebrow: "PARA EMPRESAS COM ALTO VOLUME DE CONTRATAÇÕES",
    headline: "Consulte antecedentes em segundos e contrate com mais segurança.",
    sub: "O sistema do Liberado App consulta antecedentes, valida documentos e verifica dados de candidatos e terceiros, sem depender de pesquisas manuais.",
  },
  b: {
    eyebrow: "PARA EMPRESAS QUE REALIZAM CONSULTAS RECORRENTES",
    headline: "Sistema de consulta de antecedentes e validação de documentos.",
    sub: "Com o Liberado App, sua equipe verifica informações de candidatos, terceiros e fornecedores em segundos, reunindo resultados e certidões em um só lugar.",
  },
  c: {
    eyebrow: "PARA EQUIPES COM ALTO VOLUME DE VERIFICAÇÕES",
    headline: "Realize centenas de consultas sem precisar pesquisar CPF por CPF.",
    sub: "O sistema do Liberado App permite consultar antecedentes, validar documentos e verificar dados em massa, reduzindo o trabalho manual da sua equipe.",
  },
  d: {
    eyebrow: "PARA EMPRESAS QUE AINDA REALIZAM CONSULTAS MANUAIS",
    headline: "Substitua horas de pesquisas de antecedentes por consultas em segundos.",
    sub: "Com o sistema do Liberado App, sua equipe realiza verificações automáticas em diferentes fontes e recebe os resultados e certidões em um único relatório.",
  },
} as const;
type VKey = keyof typeof VARIANTS;

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { v?: VKey } => {
    const v = search["v"];
    return typeof v === "string" && v in VARIANTS ? { v: v as VKey } : {};
  },
  head: () => ({
    meta: [
      { title: "Liberado App — Consulte antecedentes em segundos" },
      { name: "description", content: "O sistema do Liberado App consulta antecedentes, valida documentos e verifica dados de candidatos e terceiros, sem depender de pesquisas manuais." },
      { property: "og:title", content: "Liberado App — Consulte antecedentes em segundos" },
      { property: "og:description", content: "Consulte antecedentes, valide documentos e verifique dados de candidatos e terceiros em segundos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { v = "a" } = Route.useSearch();
  return (
    <DemoProvider variant={v}>
      <Header />
      <main>
        <Hero v={v} />
        <Proof />
        <Cost />
        <Shift />
        <Pillars />
        <Cases />
        <Fit />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </DemoProvider>
  );
}

function Cta({ className = "", label = "Solicitar demonstração" }: { className?: string; label?: string }) {
  const { open } = useDemo();
  return (
    <button
      onClick={open}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-cta px-7 py-3.5 text-sm font-semibold text-cta-foreground shadow-[0_10px_30px_-10px_color-mix(in_oklab,var(--cta)_80%,transparent)] transition hover:-translate-y-0.5 hover:brightness-95 ${className}`}
    >
      {label}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </button>
  );
}

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xs font-semibold uppercase tracking-wide text-brand">{children}</p>
);

const NAV = [["Problema", "#problema"], ["Solução", "#solucao"], ["Recursos", "#recursos"], ["Cases", "#cases"], ["FAQ", "#faq"]] as const;

function Header() {
  const { open } = useDemo();
  const [menu, setMenu] = useState(false);
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full bg-card/90 py-2 pl-5 pr-2 sm:py-2.5 sm:pl-6 sm:pr-2.5 shadow-lg backdrop-blur-md">
        <a href="#topo" className="shrink-0"><img src={logo.url} alt="Liberado" className="h-6 w-auto sm:h-7" /></a>
        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map(([l, h]) => <a key={h} href={h} className="text-sm font-medium text-navy transition hover:text-brand">{l}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={open} className="hidden rounded-full bg-cta px-5 py-2.5 text-sm sm:inline-flex font-semibold text-cta-foreground transition hover:brightness-95">Solicitar demonstração</button>
          <button className="grid size-10 place-items-center rounded-full text-navy md:hidden" onClick={() => setMenu(!menu)} aria-label="Menu"><Menu className="size-5" /></button>
        </div>
      </div>
      {menu && (
        <nav className="mx-auto mt-2 grid max-w-5xl gap-1 rounded-3xl bg-card p-4 shadow-lg md:hidden">
          {NAV.map(([l, h]) => <a key={h} href={h} onClick={() => setMenu(false)} className="rounded-xl px-4 py-2.5 text-sm font-medium text-navy hover:bg-secondary">{l}</a>)}
          <button onClick={() => { setMenu(false); open(); }} className="mt-2 rounded-full bg-cta px-5 py-3 text-sm font-semibold text-cta-foreground">Solicitar demonstração</button>
        </nav>
      )}
    </header>
  );
}

function Hero({ v }: { v: VKey }) {
  const c = VARIANTS[v];
  return (
    <section id="topo" className="relative overflow-hidden bg-navy pb-28 pt-28 text-primary-foreground sm:pb-36 sm:pt-36 lg:pb-44">
      <img src={heroImg.url} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-linear-to-r from-navy via-navy/90 to-navy/40" />
      <div className="animate-glow absolute -left-40 top-20 size-[30rem] rounded-full bg-brand/25 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Reveal><Eyebrow>{c.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={100}><h1 className="mt-5 text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">{c.headline}</h1></Reveal>
          <Reveal delay={200}><p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg text-primary-foreground/75">{c.sub}</p></Reveal>
          <Reveal delay={300} className="mt-9 flex flex-col items-start gap-3">
            <Cta className="w-full sm:w-auto" />
            <p className="text-xs text-primary-foreground/55">Conheça o sistema na prática com nosso time comercial.</p>
          </Reveal>
        </div>
        <Reveal delay={250} className="relative min-w-0">
          <div className="animate-float"><HeroMockup /></div>
          <div className="absolute -bottom-6 -left-6 hidden items-center gap-3 rounded-2xl bg-card px-4 py-3 text-navy shadow-xl sm:flex">
            <span className="grid size-9 animate-icon place-items-center rounded-xl bg-brand/15 text-brand"><Zap className="size-4" /></span>
            <span className="text-xs font-semibold">Resultados e certidões<br />em um único relatório</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const BRANDS = ["JBS", "Haganá", "Super Muffato", "Angeloni", "Marisa", "Drogaria Araujo"];

function Proof() {
  return (
    <section className="curve-top relative -mt-16 bg-background pb-20 pt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal><h2 className="max-w-2xl text-2xl font-bold tracking-tight text-navy sm:text-3xl">Centenas de empresas já utilizam o sistema Liberado App.</h2></Reveal>
        <Reveal delay={150} className="relative mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee flex w-max gap-4">
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <div key={i} className="grid h-20 w-44 sm:h-24 sm:w-52 text-lg sm:text-xl shrink-0 place-items-center rounded-2xl bg-navy font-bold tracking-tight text-primary-foreground">{b}</div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const PAINS = [
  { icon: Globe, t: "Pesquisas manuais em vários sites", d: "Sua equipe precisa acessar diferentes portais, emitir certidões e organizar informações a cada nova contratação." },
  { icon: Hourglass, t: "Demora no resultado das consultas", d: "Esperar horas ou dias pelo retorno das verificações atrasa processos seletivos e aumenta o tempo de contratação." },
  { icon: ShieldAlert, t: "Contratações sem dados suficientes", d: "A falta de informações relevantes sobre candidatos e terceiros aumenta a exposição da empresa a fraudes e riscos." },
];

function Cost() {
  return (
    <section id="problema" className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="text-center"><h2 className="mx-auto max-w-3xl text-[1.7rem] leading-tight font-bold tracking-tight text-navy sm:text-4xl sm:leading-tight">Quanto tempo sua empresa ainda perde consultando antecedentes?</h2></Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PAINS.map((p, i) => (
            <Reveal key={p.t} delay={i * 120} className="group rounded-3xl bg-navy p-6 sm:p-8 text-primary-foreground transition hover:-translate-y-1.5">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand/15 text-brand"><p.icon className="size-5 animate-icon" style={{ animationDelay: `${i * 400}ms` }} /></span>
                <span className="text-sm font-semibold text-primary-foreground/30">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-lg font-semibold">{p.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/65">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Shift() {
  return (
    <section id="solucao" className="curve-top relative overflow-hidden bg-navy py-24 text-primary-foreground">
      <img src={teamImg.url} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-15" />
      <div className="absolute inset-0 bg-linear-to-b from-navy/70 to-navy" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="max-w-3xl border-l-2 border-brand pl-6">
          <h2 className="text-[1.7rem] leading-tight font-bold tracking-tight sm:text-4xl sm:leading-tight">Substitua horas de pesquisas manuais por consultas em segundos.</h2>
          <p className="mt-5 text-lg leading-relaxed text-primary-foreground/70">Com o sistema do Liberado App, sua equipe informa o CPF ou CNPJ, escolhe quais informações deseja verificar e recebe os resultados e certidões em um único relatório, sem precisar consultar vários sites.</p>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-3xl border border-primary-foreground/10 bg-primary-foreground/5 p-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-foreground/50">Processo tradicional</p>
            <ul className="mt-6 space-y-4">
              {["Pesquisas manuais em diferentes sites.", "Horas ou dias esperando pelos resultados.", "Consultas individuais e relatórios padronizados."].map((t) => (
                <li key={t} className="flex gap-3 text-primary-foreground/70"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-destructive/20 text-destructive"><X className="size-3.5" /></span>{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150} className="relative rounded-3xl bg-card p-6 sm:p-8 text-navy shadow-2xl">
            <span className="absolute -top-3 right-6 rounded-full bg-cta px-3 py-1 text-xs font-semibold text-cta-foreground">Liberado App</span>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">Com o Liberado App</p>
            <ul className="mt-6 space-y-4">
              {[[Layers, "Consultas automatizadas em um único sistema."], [Clock, "Resultados das consultas em segundos."], [Users, "Verificações em massa e personalizadas."]].map(([I, t], i) => {
                const Icon = I as typeof Layers;
                return (
                  <li key={t as string} className="flex gap-3 font-medium"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand/15 text-brand"><Icon className="size-3.5 animate-icon" style={{ animationDelay: `${i * 300}ms` }} /></span>{t as string}</li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  { tag: "VERIFICAÇÃO DE ANTECEDENTES", h: "Tenha mais informações antes de realizar uma contratação.", p: "Consulte antecedentes criminais, confira dados cadastrais e valide documentos em segundos. Receba as informações e certidões disponíveis em um único relatório.", i: "Mais informações para realizar contratações com segurança.", M: PersonMockup },
  { tag: "AUTOMAÇÃO DE CONSULTAS", h: "Consulte centenas de candidatos sem pesquisar um por um.", p: "Importe listas de CPF ou CNPJ e deixe o sistema realizar as verificações automaticamente. Sua equipe acompanha os resultados sem precisar repetir cada pesquisa.", i: "Mais consultas realizadas com menos trabalho manual para o RH.", M: BulkMockup },
  { tag: "CONSULTAS PERSONALIZADAS", h: "Pague apenas pelas informações que precisa consultar.", p: "Configure diferentes tipos de consulta para cada necessidade da empresa. Escolha quais informações verificar e acompanhe o custo de cada consulta diretamente no sistema.", i: "Redução de gastos com informações que sua empresa não utiliza.", M: ProfileMockup },
  { tag: "ANÁLISE COM INTELIGÊNCIA ARTIFICIAL", h: "Reduza o tempo gasto lendo e conferindo cada certidão.", p: "O sistema utiliza inteligência artificial para resumir os resultados das consultas e destacar informações relevantes, conforme os critérios definidos pela sua empresa.", i: "Menos tempo conferindo documentos e interpretando resultados.", M: AiMockup },
];

function Pillars() {
  return (
    <section id="recursos" className="curve-top relative -mt-12 bg-background py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="text-center"><h2 className="mx-auto max-w-3xl text-[1.7rem] leading-tight font-bold tracking-tight text-navy sm:text-4xl sm:leading-tight">Um sistema para consultar, verificar e analisar informações.</h2></Reveal>
        <div className="mt-14 space-y-20 sm:mt-20 sm:space-y-24">
          {FEATURES.map((f, i) => (
            <div key={f.tag} className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
              <Reveal className={`min-w-0 ${i % 2 ? "lg:order-2" : ""}`}>
                <span className="inline-block rounded-full bg-brand/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-navy">{f.tag}</span>
                <h3 className="mt-5 text-2xl font-bold tracking-tight text-navy sm:text-3xl">{f.h}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{f.p}</p>
                <p className="mt-6 flex items-start gap-3 rounded-2xl bg-card p-4 text-sm font-medium text-navy shadow-sm">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-primary-foreground"><Check className="size-3.5" /></span>{f.i}
                </p>
              </Reveal>
              <Reveal delay={150} className={`relative min-w-0 ${i % 2 ? "lg:order-1" : ""}`}>
                <div className="absolute -inset-2 sm:-inset-4 -z-0 rounded-[2rem] bg-brand/10" />
                <div className="relative"><f.M /></div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const CASES = [
  { k: "Velocidade", icon: Zap, t: "De dias para segundos", d: "Empresas que dependiam de consultas terceirizadas, com retorno em dois ou três dias, passaram a realizar verificações automatizadas diretamente pelo sistema." },
  { k: "Segurança", icon: ShieldCheck, t: "63 mandados identificados", d: "Segundo os fundadores, uma operação de controle de acesso identificou 63 mandados de prisão por meio das verificações realizadas em aproximadamente seis a sete meses." },
  { k: "Escala", icon: Building2, t: "Consultas para várias empresas", d: "Uma consultoria de recrutamento utiliza o sistema para concentrar as verificações de diferentes empresas atendidas, organizando as consultas por operação." },
];

function Cases() {
  return (
    <section id="cases" className="curve-top bg-navy py-24 text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal><h2 className="max-w-3xl text-[1.7rem] leading-tight font-bold tracking-tight sm:text-4xl sm:leading-tight">Como empresas brasileiras utilizam o sistema Liberado App.</h2></Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {CASES.map((c, i) => (
            <Reveal key={c.t} delay={i * 120} className="flex flex-col rounded-3xl bg-navy-soft p-6 sm:p-8 transition hover:-translate-y-1.5">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand/15 text-brand"><c.icon className="size-5 animate-icon" style={{ animationDelay: `${i * 400}ms` }} /></span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-brand">Case 0{i + 1} — {c.k}</p>
              <h3 className="mt-2 text-xl font-bold">{c.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/65">{c.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Fit() {
  return (
    <section className="curve-top relative -mt-12 bg-background py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="text-center"><h2 className="text-[1.7rem] leading-tight font-bold tracking-tight text-navy sm:text-4xl sm:leading-tight">O sistema do Liberado App é indicado para sua empresa?</h2></Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-3xl bg-card p-6 sm:p-8 shadow-sm ring-2 ring-brand/40">
            <p className="text-sm font-bold uppercase tracking-wide text-brand">Ideal para empresas que...</p>
            <ul className="mt-6 space-y-4">
              {["Realizam dezenas ou centenas de contratações todos os meses.", "Precisam consultar antecedentes de forma recorrente em sua operação.", "Possuem equipes que ainda realizam pesquisas e verificações manuais.", "Precisam verificar dados de candidatos, terceiros ou fornecedores."].map((t) => (
                <li key={t} className="flex gap-3 text-navy"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" />{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150} className="rounded-3xl bg-secondary p-8">
            <p className="text-sm font-bold uppercase tracking-wide text-muted-foreground">Não é indicado para quem...</p>
            <ul className="mt-6 space-y-4">
              {["Deseja consultar o próprio CPF ou resolver restrições de crédito.", "Busca emitir uma certidão de antecedentes para uso particular.", "Procura realizar uma consulta individual sem finalidade empresarial."].map((t) => (
                <li key={t} className="flex gap-3 text-muted-foreground"><XCircle className="mt-0.5 size-5 shrink-0 text-destructive/70" />{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const FAQ = [
  ["Minha equipe poderá realizar as consultas diretamente?", "Sim. O Liberado App é um sistema que sua equipe utiliza diretamente para realizar verificações, acessar resultados e consultar certidões, sem precisar solicitar cada pesquisa a terceiros."],
  ["Quanto tempo leva para receber o resultado das consultas?", "As verificações automatizadas normalmente levam entre 15 segundos e um minuto. O tempo pode variar conforme o tipo de consulta e a disponibilidade das fontes de informação."],
  ["Preciso fazer uma implantação para utilizar o sistema?", "Não é necessário desenvolver um projeto de implantação para utilizar a plataforma web. Nossa equipe orienta a configuração inicial e os primeiros passos para realizar as consultas."],
  ["O sistema pode ser integrado ao software que já utilizo?", "Sim. O Liberado App disponibiliza integrações via API, conforme o plano contratado. Nosso time pode avaliar as possibilidades de integração com os sistemas utilizados pela sua empresa."],
  ["Como funciona a cobrança das consultas no Liberado App?", "Os planos funcionam com créditos mensais. Cada verificação tem um custo conforme as informações selecionadas, e o valor unitário pode variar de acordo com o plano contratado."],
] as const;

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-background pb-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <Reveal className="text-center"><Eyebrow>FAQ</Eyebrow><h2 className="mt-3 text-[1.7rem] leading-tight font-bold tracking-tight text-navy sm:text-4xl sm:leading-tight">Perguntas frequentes</h2></Reveal>
        <div className="mt-12 space-y-3">
          {FAQ.map(([q, a], i) => (
            <Reveal key={q} delay={i * 60} className="overflow-hidden rounded-2xl bg-card shadow-sm">
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-navy">
                {q}<ChevronDown className={`size-5 shrink-0 text-brand transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <p className="overflow-hidden px-6 text-sm leading-relaxed text-muted-foreground"><span className="block pb-5">{a}</span></p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="bg-background pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-navy px-6 py-14 text-center sm:py-16 text-primary-foreground sm:px-16">
          <div className="animate-glow absolute -right-20 -top-20 size-80 rounded-full bg-brand/30 blur-3xl" />
          <div className="animate-glow absolute -bottom-24 -left-16 size-72 rounded-full bg-cta/15 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-[1.7rem] leading-tight font-bold tracking-tight sm:text-4xl sm:leading-tight">Conheça o sistema que realiza suas consultas em segundos.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-primary-foreground/70">Veja como o Liberado App funciona na prática e descubra como automatizar as verificações de acordo com a demanda da sua empresa.</p>
            <div className="mt-9 flex flex-col items-center gap-3">
              <Cta />
              <p className="text-xs text-primary-foreground/55">Conheça o sistema na prática com nosso time comercial.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="curve-top bg-navy py-14 text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <img src={logo.url} alt="Liberado" loading="lazy" className="h-8 w-auto rounded-lg bg-card px-3 py-1.5" />
        <p className="text-sm text-primary-foreground/50">© {new Date().getFullYear()} Liberado App. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
