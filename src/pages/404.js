import Texto from "@/components/Texto";
import { perdida } from "@/lib/legal.mjs";

const html = perdida([
  ["/", "Início", "Quem é Estevam Souza"],
  ["/projects", "Projetos", "Sistemas, sites, aplicativos e extensões"],
  ["/articles", "Artigos", "Posts do blog, guias e artigos"],
  ["/about", "Sobre", "Experiência, formação e competências"],
  ["https://www.estevamsouza.com.br/contact", "Contato", "Mande uma mensagem"],
]);

export default function NaoEncontrada() {
  return <Texto titulo="Página não encontrada" descricao="Este endereço não existe." html={html} oculta />;
}
