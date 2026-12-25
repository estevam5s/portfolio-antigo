const ano = (d) => (d || "").slice(0, 4);
export const periodo = (i) => (i.atual ? `${ano(i.inicio)} até hoje` : [...new Set([ano(i.inicio), ano(i.fim)].filter(Boolean))].join(" a "));
export const dia = (d) => (d || "").slice(0, 10).split("-").reverse().join("/");
