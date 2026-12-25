import React, { useRef } from "react";
import {
  motion,
  useScroll,
} from "framer-motion";
import LiIcon from "./LiIcon";


const Details = ({ position, company, companyLink, time, address, work }) => {
  const ref = useRef(null);
  return (
    <li
      ref={ref}
      className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-start justify-between md:w-[80%]"
    >
      <LiIcon reference={ref} />
      <motion.div
        initial={{ y: 50 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring" }}
      >
        <h3 className="capitalize font-bold text-2xl sm:text-xl xs:text-lg">
          {position}{" "}
          <a
            className="capitalize text-primary dark:text-primaryDark"
            href={companyLink}
            target={"_blank"}
          >
            @{company}
          </a>
        </h3>
        <span className="capitalize text-dark/75 font-medium dark:text-light/50 xs:text-sm">
          {time} | {address}
        </span>
        <p className="font-medium w-full md:text-sm"> {work}</p>
      </motion.div>
    </li>
  );
};

const Experience = () => {

  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });

  return (

    <div className="my-64">
      <h2 className="font-bold text-8xl mb-32 w-full text-center md:text-6xl xs:text-4xl md:mb-16">
        Experience
      </h2>

      <div ref={ref} className="relative w-[75%] mx-auto lg:w-[90%] md:w-full">
        <motion.div
          className="absolute left-9 top-0 w-[4px] md:w-[2px] md:left-[30px] xs:left-[20px] h-full bg-dark 
            origin-top  dark:bg-primaryDark dark:shadow-3xl"
          style={{ scaleY: scrollYProgress }}
        />
        <ul className="w-full flex flex-col items-start justify-between ml-4 xs:ml-2">
          <Details
            position="Assistente de operações"
            company="NV Seguros Digitais - Corretora de Seguros · Part-time"
            companyLink="https://www.nvseguros.com.br/"
            time="2024-2024"
            address="Floripa, SC"
            work="Operacional comercial. Busca de cotações, contato com cliente, contato com as seguradoras, suporte ao comercial, CRM"
          />
          <Details
            position="Infrastructure Engineer"
            company="IBGE · Part-time"
            companyLink="https://www.ibge.gov.br/"
            time="2023-2024"
            address="Floripa, SC"
            work="Organização e interpretação de dados estatísticos, contribuindo para a produção de informação relevante para a tomada de decisão."
          />
          <Details
            position="Desenvolvedor de software"
            company="VoltBras · Part-time"
            companyLink="https://voltbras.com/home/"
            time="2022-2022"
            address="Floripa, SC"
            work="Atuei como estagiário na VoltBras, uma empresa inovadora que se destaca no setor de mobilidade elétrica. A VoltBras é dedicada a oferecer soluções sustentáveis para a recarga de veículos elétricos, desenvolvendo tecnologia para facilitar o acesso e a gestão de estações de recarga, promovendo um futuro mais verde e eficiente no transporte."
          />
          <Details
            position="Barman"
            company="Bar e restaurante pedacinho do ceu · Full-time"
            companyLink="https://pedacinhodoceuwebsite-git-main-estevamsl.vercel.app/"
            time="2014-2022"
            address="Floripa, SC"
            work="Trabalhar como barman por sete anos e meio em um restaurante é uma jornada rica em aprendizado e criatividade. Ao longo desse tempo, certamente teve a oportunidade de preparar uma ampla variedade de bebidas, desde clássicos até criações exclusivas."
          />
        </ul>
      </div>
    </div>
  );
};

export default Experience;
