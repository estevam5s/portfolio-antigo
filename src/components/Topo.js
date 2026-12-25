import Head from "next/head";

const Topo = ({ titulo, descricao, imagem }) => (
  <Head>
    <title>{`${titulo} | Estevam Souza`}</title>
    <meta name="description" content={descricao} />
    <meta property="og:title" content={titulo} />
    <meta property="og:description" content={descricao} />
    {imagem && <meta property="og:image" content={imagem} />}
  </Head>
);

export default Topo;
