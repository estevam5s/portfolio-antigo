import Link from "next/link";
import Capa from "@/components/Capa";
import Layout from "@/components/Layout";
import Topo from "@/components/Topo";
import TransitionEffect from "@/components/TransitionEffect";
import { markdown } from "@/lib/markdown.mjs";
import { ler } from "@/lib/painel.mjs";

const Marcas = ({ titulo, itens }) => itens.length > 0 && (
  <div className="mt-8">
    <h2 className="mb-3 text-lg font-bold">{titulo}</h2>
    <ul className="flex flex-wrap gap-2">
      {itens.map((t) => <li key={t} className="rounded-lg border border-solid border-dark px-3 py-1 text-sm font-medium dark:border-light">{t}</li>)}
    </ul>
  </div>
);

export default function Projeto({ p, html, tipo }) {
  const links = [p.site && { titulo: "Abrir o site", url: p.site }, p.codigo && { titulo: "Código no GitHub", url: p.codigo }, ...p.links].filter(Boolean);
  return (
    <>
      <Topo titulo={p.nome} descricao={p.descricao} imagem={p.capa} />
      <TransitionEffect />
      <main className="mb-16 w-full dark:text-light">
        <Layout className="pt-16 md:pt-8">
          <Link href="/projects" className="font-medium underline underline-offset-2">Todos os projetos</Link>
          <p className="mt-8 text-xl font-medium text-primary dark:text-primaryDark">{[...new Set([tipo, p.categoria, p.ano])].filter(Boolean).join(" · ")}</p>
          <h1 className="my-2 text-6xl font-bold md:text-4xl">{p.nome}</h1>
          <p className="max-w-3xl text-lg font-medium md:text-base">{p.descricao}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {links.map((l, i) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener"
                className={`rounded-lg border-2 border-solid border-dark px-5 py-2 font-semibold dark:border-light ${i ? "" : "bg-dark text-light dark:bg-light dark:text-dark"}`}>
                {l.titulo}
              </a>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-5 gap-12 lg:grid-cols-1">
            <div className="col-span-3 lg:col-span-1">
              {p.pagina ? (
                <figure className="overflow-hidden rounded-2xl border-2 border-solid border-dark dark:border-light">
                  <figcaption className="border-b-2 border-solid border-dark px-4 py-2 text-sm font-medium dark:border-light">Prévia do site, role para ver a página</figcaption>
                  <div className="max-h-[70vh] overflow-y-auto" tabIndex={0} aria-label={`Prévia de ${p.nome}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.pagina} alt={`Página inicial de ${p.nome}`} className="block w-full" />
                  </div>
                </figure>
              ) : (
                <div className="overflow-hidden rounded-2xl border-2 border-solid border-dark dark:border-light"><Capa p={p} /></div>
              )}
              {p.imagens.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-1">
                  {p.imagens.map((i) => (
                    <a key={i.url} href={i.url} target="_blank" rel="noopener">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={i.url} alt={i.titulo || `Tela de ${p.nome}`} loading="lazy" className="w-full rounded-lg border border-solid border-dark dark:border-light" />
                    </a>
                  ))}
                </div>
              )}
            </div>
            <div className="col-span-2 lg:col-span-1">
              {html && <div className="detalhes" dangerouslySetInnerHTML={{ __html: html }} />}
              <Marcas titulo="Stack" itens={p.stack} />
              <Marcas titulo="Assuntos" itens={p.tags.filter((t) => !p.stack.includes(t))} />
              {p.situacao && <p className="mt-8 font-medium">Situação: {p.situacao}</p>}
            </div>
          </div>
        </Layout>
      </main>
    </>
  );
}

export async function getStaticPaths() {
  return { paths: [], fallback: "blocking" };
}

export async function getStaticProps({ params }) {
  const lista = await ler("projetos", { completos: true });
  const resumo = lista?.projetos.find((x) => x.slug === params.slug);
  if (!resumo) return { notFound: true, revalidate: 30 };
  const p = { detalhes: "", imagens: [], ...resumo, ...((await ler("projeto", { slug: params.slug })) ?? {}) };
  const { html } = await markdown(p.detalhes);
  return { props: { p, html, tipo: lista.tipos[p.tipo] ?? "" }, revalidate: 30 };
}
