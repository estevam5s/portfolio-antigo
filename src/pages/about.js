import Layout from "@/components/Layout";
import Topo from "@/components/Topo";
import { ler } from "@/lib/painel.mjs";
import Image from "next/image";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import Skills from "@/components/Skills";
import LinhaDoTempo from "@/components/LinhaDoTempo";
import AnimatedText from "@/components/AnimatedText";
import TransitionEffect from "@/components/TransitionEffect";

function AnimatedNumberFramerMotion({ value }) {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 3000 });
  const isInView = useInView(ref, { once: true });
  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [motionValue, value, isInView]);

  useEffect(
    () =>
      springValue.on("change", (latest) => {
        if (ref.current && latest.toFixed(0) <= value) {
          ref.current.textContent = latest.toFixed(0);
        }
      }),
    [springValue, value]
  );

  return <span ref={ref} />;
}

export default function About({ perfil, curriculo, tecnologias, numeros }) {
  return (
    <>
      <Topo titulo="Sobre" descricao={perfil.sobre.texto} imagem={perfil.foto} />
      <TransitionEffect />
      <main
        className={`flex  w-full flex-col items-center justify-center dark:text-light`}
      >
        <Layout className="pt-16">
          <AnimatedText
            text="A paixão alimenta o propósito!"
            className="mb-16 !text-8xl !leading-tight lg:!text-7xl sm:!text-6xl xs:!text-4xl sm:mb-8"
          />

          <div className="grid w-full grid-cols-8 gap-16 sm:gap-8">
            <div className="col-span-3 flex flex-col items-start justify-start xl:col-span-4 md:order-2 
            md:col-span-8">
              <h2 className="mb-4 text-lg font-bold uppercase text-dark/75 dark:text-light/75">
                BIOGRAFIA
              </h2>
              <p className="font-medium">{perfil.sobre.texto}</p>
              <p className="mt-4 font-medium">{perfil.sobre.complemento}</p>
            </div>
            <div className="relative col-span-3 h-max rounded-2xl border-2 border-solid border-dark 
            bg-light p-8 dark:border-light dark:bg-dark
            xl:col-span-4 md:col-span-8 md:order-1
            ">
              <div
                className="absolute  top-0 -right-3 -z-10 h-[103%] w-[102%]  rounded-[2rem] rounded-br-3xl 
                bg-dark
        dark:bg-light  "
              />
              <Image
                className="aspect-square w-full rounded-2xl object-cover object-top"
                src={perfil.foto}
                width={800}
                height={800}
                alt={perfil.nome}
                sizes="(max-width: 768px) 100vw,
              (max-width: 1200px) 50vw,
              33vw"
                priority
              />
            </div>
            <div className="col-span-2 flex flex-col items-end justify-between xl:col-span-8 xl:flex-row 
            xl:items-center md:order-3">
              {numeros.map((n) => (
                <div key={n.nome} className="flex flex-col items-end justify-center xl:items-center">
                  <span className="inline-block text-7xl font-bold md:text-6xl sm:text-5xl xs:text-4xl">
                    <AnimatedNumberFramerMotion value={n.valor} />{n.mais && "+"}
                  </span>
                  <h2 className="mb-4 text-xl font-medium text-dark/75 dark:text-light/75 text-right
                  xl:text-center md:text-lg sm:text-base xs:text-sm">
                    {n.nome}
                  </h2>
                </div>
              ))}
            </div>
          </div>

          <Skills lista={tecnologias} />
          <LinhaDoTempo titulo="Experiência" itens={curriculo.experiencias} />
          <LinhaDoTempo titulo="Formação" itens={curriculo.formacao} />
        </Layout>
      </main>
    </>
  );
}

export async function getStaticProps() {
  const [perfil, curriculo, lista] = await Promise.all([ler("perfil"), ler("curriculo"), ler("projetos", { completos: true })]);
  const vistas = new Set();
  const tecnologias = perfil.tecnologias.filter((t) => !vistas.has(t.toLowerCase()) && vistas.add(t.toLowerCase()));
  const anos = perfil.sobre.numeros.find((n) => /ano/i.test(n.label));
  const numeros = [
    { nome: "Projetos", valor: lista.projetos.length },
    { nome: "Extensões do VS Code", valor: lista.projetos.filter((p) => p.tipo === "extensao").length },
    anos && { nome: "Anos de experiência", valor: parseInt(anos.value, 10) || 0, mais: anos.value.includes("+") },
  ].filter((n) => n?.valor);
  return { props: { perfil, curriculo, tecnologias, numeros }, revalidate: 30 };
}
