import Texto from "@/components/Texto";
import { corpo, docLegal, LEGAL } from "@/lib/legal.mjs";

export default function Documento(p) {
  return <Texto {...p} />;
}

export const getStaticPaths = () => ({ paths: LEGAL.map((d) => ({ params: { slug: d.slug } })), fallback: false });

// refeito a cada 5 minutos, por causa dos números do SLA
export async function getStaticProps({ params }) {
  const d = docLegal(params.slug);
  return { props: { titulo: d.titulo, descricao: d.resumo, html: await corpo(d) }, revalidate: 300 };
}
