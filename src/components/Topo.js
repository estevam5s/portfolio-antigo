import Head from "next/head";
import { useRouter } from "next/router";
import { LEGAL_URL } from "@/lib/legal.mjs";

const Topo = ({ titulo, descricao, imagem, oculta = false, dados }) => {
  const rota = useRouter().asPath.split(/[?#]/)[0];
  const url = LEGAL_URL + (rota === "/" ? "" : rota), nome = `${titulo} | Estevam Souza`, foto = imagem || `${LEGAL_URL}/social.png`;
  return (
    <Head>
      <title>{nome}</title>
      <meta key="d" name="description" content={descricao} />
      {oculta ? <meta key="r" name="robots" content="noindex, follow" /> : <link key="c" rel="canonical" href={url} />}
      <meta key="ot" property="og:title" content={nome} />
      <meta key="od" property="og:description" content={descricao} />
      <meta key="ou" property="og:url" content={url} />
      <meta key="oy" property="og:type" content="website" />
      <meta key="ol" property="og:locale" content="pt_BR" />
      <meta key="os" property="og:site_name" content="Portfólio de Estevam Souza" />
      <meta key="oi" property="og:image" content={foto} />
      <meta key="tc" name="twitter:card" content="summary_large_image" />
      <meta key="tt" name="twitter:title" content={nome} />
      <meta key="td" name="twitter:description" content={descricao} />
      <meta key="ti" name="twitter:image" content={foto} />
      {dados && <script key="ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, "\\u003c") }} />}
    </Head>
  );
};

export default Topo;
