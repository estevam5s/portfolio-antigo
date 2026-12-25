import { motion } from "framer-motion";
import React, { useRef } from "react";


const Skill = ({ name, x, y }) => {
  const ref = useRef(null);
  return (
    <motion.div
      ref={ref}
      whileHover={{ scale: 1.05 }}
      initial={{ x: 0, y: 0 }}
      whileInView={{ x: x, y: y, transition: { duration: 1.5 } }}
      viewport={{ once: true }}
      className="w-max origin-center absolute 
       font-semibold bg-dark text-light py-3 px-6 rounded-full dark:bg-light dark:text-dark
       lg:py-2 lg:px-4 md:text-sm md:py-1.5 md:px-3  xs:bg-transparent xs:dark:bg-transparent xs:text-dark xs:dark:text-light xs:font-bold
       "
    >
      {name}
    </motion.div>
  );
};

// posições em volta do centro, no desenho original
const LUGARES = [["-20vw", "2vw"], ["-5vw", "-10vw"], ["20vw", "6vw"], ["0vw", "12vw"], ["-20vw", "-15vw"], ["15vw", "-12vw"], ["-32vw", "-5vw"], ["32vw", "-5vw"], ["0vw", "-20vw"], ["-25vw", "18vw"], ["18vw", "18vw"]];

const Skills = ({ lista }) => {
  const ref = useRef(null);
  return (
    <>
      <h2 className="font-bold text-8xl mt-64 w-full text-center md:text-6xl md:mt-32">
        Tecnologias
      </h2>
      <div
        ref={ref}
        className="w-full h-[100vh] relative bg-circularLight dark:bg-circularDark  flex items-center justify-center 
      mb-64 md:mb-32 rounded-full
      lg:bg-circularLightLg lg:dark:bg-circularDarkLg md:bg-circularLightMd md:dark:bg-circularDarkMd 
      sm:bg-circularLightSm sm:dark:bg-circularDarkSm lg:h-[80vh] sm:h-[60vh] xs:h-[50vh] 
      "
      >

        <motion.div whileHover={{ scale: 1.05 }} className="flex rounded-full font-semibold bg-dark text-light p-8 shadow-dark
        dark:bg-light dark:text-dark lg:p-6 md:p-4 xs:text-xs xs:p-2
        ">
          {lista[0]}
        </motion.div>

        {LUGARES.map(([x, y], i) => lista[i + 1] && <Skill key={lista[i + 1]} name={lista[i + 1]} x={x} y={y} />)}
      </div>
      {lista.length > 12 && (
        <ul className="-mt-32 mb-64 flex flex-wrap justify-center gap-3 md:-mt-16 md:mb-32">
          {lista.slice(12).map((t) => (
            <li key={t} className="rounded-full border border-solid border-dark px-4 py-1.5 font-semibold dark:border-light md:text-sm">{t}</li>
          ))}
        </ul>
      )}
    </>
  );
};

export default Skills;
