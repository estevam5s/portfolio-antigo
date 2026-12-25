import AnimatedText from "@/components/AnimatedText";
import { motion, useMotionValue } from "framer-motion";
import Topo from "@/components/Topo";
import { dia } from "@/lib/datas";
import { ler } from "@/lib/painel.mjs";

import Layout from "@/components/Layout";
import Link from "next/link";
import { useRef } from "react";
import TransitionEffect from "@/components/TransitionEffect";

const FramerImage = motion.img;

const MovingImg = ({ title, img, link }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const imgRef = useRef(null);

  function handleMouse(event) {
    if (!img) return;
    imgRef.current.style.display = "inline-block";
    x.set(event.pageX);
    y.set(-10);
  }

  function handleMouseLeave(event) {
    imgRef.current.style.display = "none";
    x.set(0);
    y.set(0);
  }
  return (
    <>
      <Link
        href={link}
        target={"_blank"}
        className="relative"
        onMouseMove={handleMouse}
        onMouseLeave={handleMouseLeave}
      >
        <h2 className="text-xl font-semibold hover:underline dark:text-light md:text-lg xs:text-base">
          {title}
        </h2>
        <FramerImage
          src={img || undefined}
          ref={imgRef}
          alt=""
          className="w-96 max-w-none aspect-[2/1] object-cover z-10 hidden absolute rounded-lg md:!hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { duration: 0.2 } }}
          style={{
            x: x,
            y: y,
          }}
        />
      </Link>
    </>
  );
};

const Article = ({ img, title, date, link }) => {
  return (
    <motion.li
      initial={{ y: 200 }}
      whileInView={{ y: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
      viewport={{ once: true }}
      className="relative w-full p-4 py-6 my-2 rounded-xl flex sm:flex-col items-center justify-between 
      bg-light text-dark first:mt-0 border border-solid border-dark
      border-r-4 border-b-4 dark:bg-dark dark:border-light
      "
    >
      <MovingImg img={img} title={title} link={link} />
      <span className="text-primary font-semibold dark:text-primaryDark min-w-max pl-4 sm:self-start 
      sm:pl-0 xs:text-sm">
        {date}
      </span>
    </motion.li>
  );
};

const FeaturedArticle = ({ img, title, time, summary, link }) => {
  return (
    <li className="relative w-full p-4 col-span-1 bg-light border border-dark border-solid rounded-2xl 
    dark:bg-dark dark:border-light">
      <div
        className="absolute  top-0 -right-3 w-[102%] h-[103%] rounded-[2rem]  rounded-br-3xl bg-dark 
        -z-10  "
      />
      <Link
        href={link}
        target={"_blank"}
        className="inline-block rounded-lg overflow-hidden w-full"
      >
        <FramerImage
          src={img}
          alt={title}
          className="w-full aspect-[2/1] object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        />
      </Link>

      <Link href={link} target={"_blank"}>
        <h2 className="text-2xl font-bold my-2 mt-4 hover:underline xs:text-lg">
          {title}
        </h2>
      </Link>
      <p className="text-sm  mb-2">{summary}</p>
      <span className="text-primary font-semibold dark:text-primaryDark">
        {time}
      </span>
    </li>
  );
};

const FORA = [
  { titulo: "CRUD com NestJS usando Postgres", onde: "Medium", url: "https://medium.com/@estevamsouzalaureth/crud-com-nestjs-usando-postgres-com-docker-10c5c0149e5e" },
  { titulo: "Implementando uma REST API com NestJS usando o Prisma 4", onde: "Medium", url: "https://medium.com/@estevamsouzalaureth/implementando-uma-rest-api-com-nestjs-usando-o-prisma-na-sua-mais-recente-vers%C3%A3o-a-vers%C3%A3o-4-%EF%B8%8F-72d3d04bfa51" },
  { titulo: "DevNews Weekly #003: o Deno irá substituir o Node no back-end?", onde: "LinkedIn", url: "https://www.linkedin.com/pulse/devnews-weekly-003-o-deno-ir%25C3%25A1-substituir-node-backend/" },
  { titulo: "DevNews Weekly #002: compreendendo a notação Big O", onde: "LinkedIn", url: "https://www.linkedin.com/pulse/devnews-weekly-001-compreendendo-nota%25C3%25A7%25C3%25A3o-big-o-e-sua/" },
  { titulo: "DevNews Weekly #001: desenvolvendo um chatbot com NestJS", onde: "LinkedIn", url: "https://www.linkedin.com/pulse/desenvolvendo-um-chatbot-com-nestjs-backend-%25E1%25B5%2588%25E1%25B5%2589%25E1%25B5%259B-/" },
];

const Lista = ({ titulo, itens }) => itens.length > 0 && (
  <>
    <h2 className="font-bold text-4xl w-full text-center mt-32 my-16 md:text-3xl md:mt-20 md:mb-8">{titulo}</h2>
    <ul className="flex flex-col items-center relative">
      {itens.map((a) => <Article key={a.url} title={a.titulo} img={a.capa} date={a.data} link={a.url} />)}
    </ul>
  </>
);

export default function Articles({ destaques, posts, artigos }) {
  return (
    <>
      <Topo titulo="Artigos" descricao="Posts do blog, guias e artigos de Estevam Souza." />
      <TransitionEffect />
      <main className="w-full mb-16 flex flex-col items-center justify-center dark:text-light overflow-hidden">
        <Layout className="pt-16">
          <AnimatedText
            text="Palavras podem mudar o mundo!"
            className="!text-8xl !leading-tight mb-16 lg:!text-7xl sm:!text-6xl xs:!text-4xl sm:mb-8"
          />
          <ul className="grid grid-cols-2 gap-16 lg:gap-8 md:grid-cols-1 md:gap-y-16">
            {destaques.map((a) => <FeaturedArticle key={a.url} img={a.capa} title={a.titulo} time={a.tempo} summary={a.resumo} link={a.url} />)}
          </ul>
          <Lista titulo="Do blog" itens={posts} />
          <Lista titulo="Guias e artigos" itens={artigos} />
          <Lista titulo="Publicados em outros lugares" itens={FORA.map((a) => ({ ...a, data: a.onde }))} />
        </Layout>
      </main>
    </>
  );
}

export async function getStaticProps() {
  const [perfil, posts, artigos] = await Promise.all([ler("perfil"), ler("posts"), ler("paginas", { site: "artigos" })]);
  const doBlog = (posts ?? []).map((p) => ({ titulo: p.titulo, resumo: p.resumo, capa: p.capa || "", tempo: `${p.minutos} min de leitura`, data: dia(p.publicado), url: `${perfil.sites.blog}/blogs/${p.slug}` }));
  const guias = (artigos ?? []).map((p) => ({ titulo: p.titulo, capa: p.capa || "", data: dia(p.data), url: `${perfil.sites.artigos}/posts/${p.slug}` }));
  const destaques = doBlog.filter((p) => p.capa).slice(0, 2);
  return { props: { destaques, posts: doBlog.filter((p) => !destaques.includes(p)), artigos: guias }, revalidate: 30 };
}
