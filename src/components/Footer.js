import Link from "next/link";
import React from "react";
import Layout from "./Layout";
import { LEGAL_LINKS } from "@/lib/legal.mjs";

const Footer = () => {
  return (
    <footer
      className="w-full border-t-2 border-solid border-dark
    font-medium text-lg dark:text-light dark:border-light sm:text-base
    "
    >
      <Layout className="py-8 flex items-center justify-between lg:flex-col lg:py-6">
        <span>{new Date().getFullYear()} &copy; Estevam Souza. Todos os direitos reservados.</span>

        <div className="flex items-center lg:py-2">
          Feito com <span className="text-primary text-2xl px-1 dark:text-primaryDark">&#9825;	</span> e&nbsp;
          <Link
            href="https://nextjs.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            Next.js
          </Link>
        </div>

        <Link
          href="https://estevamsouza.com.br"
          target="_blank"
            rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          estevamsouza.com.br
        </Link>
      </Layout>
      <nav aria-label="Documentos" className="px-8 pb-8">
        <ul className="flex flex-wrap justify-center gap-x-6 text-base">
          {LEGAL_LINKS.map(([h, n]) => <li key={h}><Link href={h} className="inline-block py-2 underline-offset-4 hover:underline">{n}</Link></li>)}
        </ul>
      </nav>
    </footer>
  );
};

export default Footer;
