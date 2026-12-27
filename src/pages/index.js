import AnimatedText from "@/components/AnimatedText";
import { LinkArrow } from "@/components/Icons";
import Layout from "@/components/Layout";
import Topo from "@/components/Topo";
import { ler } from "@/lib/painel.mjs";
import Image from "next/image";
import Link from "next/link";
import TransitionEffect from "@/components/TransitionEffect";
import ParticlesContainer from '../components/ParticlesContainer';


export default function Home({ perfil }) {
  const link = (t) => perfil.contatos.find((c) => c.titulo.toLowerCase().startsWith(t))?.url;

  return (
    <>
      <Topo titulo="Portfólio" descricao={perfil.apresentacao} dados={{ "@context": "https://schema.org", "@type": "ProfilePage", inLanguage: "pt-BR", mainEntity: { "@type": "Person", name: "Estevam Souza", jobTitle: perfil.cargo, image: perfil.foto, url: "https://www.estevamsouza.com.br" } }} />

      <TransitionEffect />

      <article
        className={`flex min-h-screen items-center text-dark dark:text-light sm:items-start`}
      >
        <Layout className="!pt-0 md:!pt-16 sm:!pt-16">
          <ParticlesContainer />

          <div className="flex w-full items-start justify-between md:flex-col">
            <div className="w-1/2 lg:hidden md:inline-block md:w-full">
              <Image
                src={perfil.foto}
                alt={perfil.nome}
                width={800}
                height={800}
                className="aspect-square w-full max-w-lg rounded-3xl object-cover object-top"
                sizes="100vw"
                priority
              />
            </div>

            <div className="flex w-1/2 flex-col items-center self-center lg:w-full lg:text-center">
              <AnimatedText
                text="Transformando visão em realidade com código."
                className="!text-left !text-6xl xl:!text-5xl lg:!text-center lg:!text-6xl md:!text-5xl sm:!text-3xl"
              />
              <p className="mt-4 w-full text-lg font-bold text-primary dark:text-primaryDark">{perfil.cargo}, {perfil.local}</p>
              <p className="my-4 text-base font-medium md:text-sm ">
                {perfil.apresentacao}
              </p>

              <div className="mt-2 flex items-center self-start lg:self-center">
                <Link
                  href={link("currículo") ?? perfil.sites.curriculo}
                  target={"_blank"}
                  className={`flex items-center rounded-lg border-2 border-solid bg-dark p-2.5 px-6 text-lg font-semibold
             text-light hover:border-dark hover:bg-transparent hover:text-dark 
            dark:bg-light dark:text-dark dark:hover:border-light dark:hover:bg-dark dark:hover:text-light
            md:p-2 md:px-4 md:text-base
             `}
                >
                  Currículo <LinkArrow className="ml-1 !w-6 md:!w-4" />
                </Link>

                <Link
                  href={link("e-mail") ?? perfil.site}
                  className="ml-4 text-lg font-medium  text-dark underline 
                  dark:text-light md:text-base"
                >
                  Contato
                </Link>
              </div>
            </div>
          </div>
        </Layout>

      </article>
    </>
  );
}

export async function getStaticProps() {
  return { props: { perfil: await ler("perfil") }, revalidate: 30 };
}
