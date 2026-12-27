import Texto from "@/components/Texto";
import { indice, RESUMO } from "@/lib/legal.mjs";

export default function Documentos() {
  return <Texto titulo="Documentos legais" descricao={RESUMO} html={indice()} />;
}
