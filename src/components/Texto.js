import Topo from "@/components/Topo";

// O HTML vem de src/lib/legal.mjs, escrito por nós e já escapado.
const Texto = ({ titulo, descricao, html, oculta }) => (
  <>
    <Topo titulo={titulo} descricao={descricao} oculta={oculta} />
    <main id="conteudo" className="w-full text-dark dark:text-light">
      <div className="lg" dangerouslySetInnerHTML={{ __html: html }} />
    </main>
  </>
);

export default Texto;
