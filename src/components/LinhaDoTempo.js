import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import LiIcon from "./LiIcon";
import { periodo } from "@/lib/datas";

const Item = ({ item }) => {
  const ref = useRef(null);
  return (
    <li ref={ref} className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-start justify-between md:w-[80%]">
      <LiIcon reference={ref} />
      <motion.div className="w-full" initial={{ y: 50 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, type: "spring" }}>
        <h3 className="font-bold text-2xl sm:text-xl xs:text-lg">
          {item.cargo} <span className="text-primary dark:text-primaryDark">@{item.empresa}</span>
        </h3>
        <span className="text-dark/75 font-medium dark:text-light/75 xs:text-sm">
          {[periodo(item), item.local].filter(Boolean).join(" | ")}
        </span>
        <p className="font-medium w-full md:text-sm">{item.descricao}</p>
        {item.destaques.length > 0 && (
          <ul className="mt-2 list-disc pl-5 md:text-sm">
            {item.destaques.map((d) => <li key={d}>{d}</li>)}
          </ul>
        )}
      </motion.div>
    </li>
  );
};

const LinhaDoTempo = ({ titulo, itens }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center start"] });
  if (!itens.length) return null;

  return (
    <div className="my-64 md:my-32">
      <h2 className="font-bold text-8xl mb-32 w-full text-center md:text-6xl xs:text-4xl md:mb-16">{titulo}</h2>
      <div ref={ref} className="relative w-[75%] mx-auto lg:w-[90%] md:w-full">
        <motion.div
          className="absolute left-9 top-0 w-[4px] md:w-[2px] md:left-[30px] xs:left-[20px] h-full bg-dark origin-top dark:bg-primaryDark dark:shadow-3xl"
          style={{ scaleY: scrollYProgress }}
        />
        <ul className="w-full flex flex-col items-start justify-between ml-4 xs:ml-2">
          {itens.map((i) => <Item key={i.empresa + i.cargo} item={i} />)}
        </ul>
      </div>
    </div>
  );
};

export default LinhaDoTempo;
