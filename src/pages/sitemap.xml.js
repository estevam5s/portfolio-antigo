import { ler } from "@/lib/painel.mjs";
import { LEGAL_LINKS, LEGAL_URL } from "@/lib/legal.mjs";

export default function Mapa() {
  return null;
}

export async function getServerSideProps({ res }) {
  const lista = await ler("projetos", { completos: true });
  const rotas = ["", "/about", "/projects", "/articles", ...(lista?.projetos ?? []).map((p) => `/projects/${encodeURIComponent(p.slug)}`), "/legal", ...LEGAL_LINKS.map(([h]) => h)];
  res.setHeader("content-type", "application/xml; charset=utf-8");
  res.setHeader("cache-control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.end(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${rotas.map((r) => `<url><loc>${LEGAL_URL}${r}</loc></url>`).join("")}</urlset>`);
  return { props: {} };
}
