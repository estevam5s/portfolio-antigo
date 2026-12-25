import { estado } from "@/lib/painel.mjs";

export default async function handler(_req, res) {
  res.setHeader("cache-control", "no-store");
  res.json(await estado("projetos", { completos: true }, (d) => d?.projetos.length ?? 0));
}
