import { useMemo, useState } from "react";
import Link from "next/link";
import AnimatedText from "@/components/AnimatedText";
import Capa from "@/components/Capa";
import { GithubIcon } from "@/components/Icons";
import Layout from "@/components/Layout";
import Topo from "@/components/Topo";
import TransitionEffect from "@/components/TransitionEffect";
import { ler } from "@/lib/painel.mjs";

const normal = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const FeaturedProject = ({ p }) => (
  <article
    className="relative flex w-full items-center justify-between rounded-3xl rounded-br-2xl border border-solid border-dark bg-light p-12
    shadow-2xl dark:border-light dark:bg-dark lg:flex-col lg:p-8 xs:rounded-2xl xs:rounded-br-3xl xs:p-4"
  >
    <div className="absolute top-0 -right-3 -z-10 h-[103%] w-[101%] rounded-[2.5rem] rounded-br-3xl bg-dark dark:bg-light xs:-right-2 xs:h-[102%] xs:w-[100%] xs:rounded-[1.5rem]" />
    <Link href={`/projects/${p.slug}`} className="group w-1/2 overflow-hidden rounded-lg lg:w-full">
      <Capa p={p} />
    </Link>
    <div className="flex w-1/2 flex-col items-start justify-between pl-6 lg:w-full lg:pl-0 lg:pt-6">
      <span className="text-xl font-medium text-primary dark:text-primaryDark xs:text-base">{p.categoria}</span>
      <Link href={`/projects/${p.slug}`} className="underline-offset-2 hover:underline">
        <h2 className="my-2 w-full text-left text-4xl font-bold lg:text-3xl xs:text-2xl">{p.nome}</h2>
      </Link>
      <p className="my-2 font-medium text-dark dark:text-light sm:text-sm">{p.descricao}</p>
      <p className="text-sm text-dark/75 dark:text-light/75">{p.stack.slice(0, 6).join(", ")}</p>
      <div className="mt-4 flex items-center gap-4">
        <Link href={`/projects/${p.slug}`} className="rounded-lg bg-dark p-2 px-6 text-lg font-semibold text-light dark:bg-light dark:text-dark sm:px-4 sm:text-base">
          Ver projeto
        </Link>
        {p.site && <a href={p.site} target="_blank" rel="noopener" className="font-medium underline underline-offset-2">Abrir o site</a>}
      </div>
    </div>
  </article>
);

const Project = ({ p }) => (
  <article
    className="relative flex h-full w-full flex-col rounded-2xl rounded-br-2xl border border-solid border-dark bg-light p-6 shadow-2xl
    dark:border-light dark:bg-dark xs:p-4"
  >
    <div className="absolute top-0 -right-2 -z-10 h-[102%] w-[101%] rounded-[1.5rem] rounded-br-3xl bg-dark dark:bg-light" />
    <Link href={`/projects/${p.slug}`} className="group w-full overflow-hidden rounded-lg"><Capa p={p} /></Link>
    <div className="mt-4 flex w-full grow flex-col items-start">
      <span className="font-medium text-primary dark:text-primaryDark">{p.categoria}</span>
      <Link href={`/projects/${p.slug}`} className="underline-offset-2 hover:underline">
        <h2 className="my-1 text-left text-2xl font-bold lg:text-xl">{p.nome}</h2>
      </Link>
      <p className="line-clamp-3 text-sm">{p.descricao}</p>
      <div className="mt-auto flex w-full items-center justify-between pt-4">
        <span className="text-sm text-dark/75 dark:text-light/75">{p.stack.slice(0, 3).join(", ")}</span>
        {p.codigo && <a href={p.codigo} target="_blank" rel="noopener" className="w-7 shrink-0" aria-label={`Código de ${p.nome}`}><GithubIcon /></a>}
      </div>
    </div>
  </article>
);

export default function Projects({ projetos, tipos }) {
  const [tipo, setTipo] = useState("");
  const [busca, setBusca] = useState("");
  const [mostrar, setMostrar] = useState(18);
  const contagem = useMemo(() => projetos.reduce((c, p) => ({ ...c, [p.tipo]: (c[p.tipo] ?? 0) + 1 }), {}), [projetos]);
  const filtrando = tipo || busca.trim();
  const lista = projetos.filter((p) => (!tipo || p.tipo === tipo)
    && normal(busca).split(/\s+/).every((t) => normal([p.nome, p.categoria, p.descricao, ...p.stack, ...p.tags].join(" ")).includes(t)));
  const destaques = filtrando ? [] : lista.filter((p) => p.destaque).slice(0, 3);
  const resto = lista.filter((p) => !destaques.includes(p));
  const mudar = (f) => (v) => { f(v); setMostrar(18); };

  return (
    <>
      <Topo titulo="Projetos" descricao="Sistemas, sites, aplicativos, linguagens e extensões do VS Code criados por Estevam Souza." />
      <TransitionEffect />
      <main className="mb-16 flex w-full flex-col items-center justify-center dark:text-light">
        <Layout className="pt-16">
          <AnimatedText text="A imaginação supera o conhecimento!" className="mb-16 !text-8xl !leading-tight lg:!text-7xl sm:mb-8 sm:!text-6xl xs:!text-4xl" />

          <div className="mb-16 flex flex-col gap-4">
            <input
              type="search" value={busca} onChange={(e) => mudar(setBusca)(e.target.value)} aria-label="Buscar projetos" placeholder="Buscar por nome ou tecnologia"
              className="w-full max-w-md rounded-lg border-2 border-solid border-dark bg-transparent px-4 py-2 font-medium dark:border-light"
            />
            <div className="flex flex-wrap gap-2" role="group" aria-label="Tipo de projeto">
              {[["", "Todos", projetos.length], ...Object.entries(tipos).filter(([t]) => contagem[t]).map(([t, n]) => [t, n, contagem[t]])].map(([t, nome, n]) => (
                <button key={t} type="button" aria-pressed={tipo === t} onClick={() => mudar(setTipo)(t)}
                  className={`rounded-lg border-2 border-solid border-dark px-3 py-1 text-sm font-semibold dark:border-light ${tipo === t ? "bg-dark text-light dark:bg-light dark:text-dark" : ""}`}>
                  {nome} {n}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-6 gap-16 gap-y-20 xl:gap-10 md:gap-y-12">
            {destaques.map((p) => <div key={p.id} className="col-span-6"><FeaturedProject p={p} /></div>)}
            {resto.slice(0, mostrar).map((p) => <div key={p.id} className="col-span-2 lg:col-span-3 sm:col-span-6"><Project p={p} /></div>)}
          </div>
          {!lista.length && <p className="text-center text-xl font-medium">Nenhum projeto com esse filtro.</p>}
          {resto.length > mostrar && (
            <button type="button" onClick={() => setMostrar(mostrar + 24)} className="mx-auto mt-16 block rounded-lg bg-dark px-6 py-2.5 text-lg font-semibold text-light dark:bg-light dark:text-dark">
              Mostrar mais ({resto.length - mostrar})
            </button>
          )}
        </Layout>
      </main>
    </>
  );
}

export async function getStaticProps() {
  const { projetos, tipos } = await ler("projetos", { completos: true });
  const enxutos = projetos.map(({ id, slug, nome, categoria, tipo, descricao, tags, stack, capa, icone, site, codigo, destaque }) => ({ id, slug, nome, categoria, tipo, descricao, tags, stack, capa, icone, site, codigo, destaque }));
  return { props: { projetos: enxutos, tipos }, revalidate: 30 };
}
