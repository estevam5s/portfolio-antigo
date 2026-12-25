import Link from "next/link";
import React from "react";
import Layout from "./Layout";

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
            className="underline underline-offset-2"
          >
            Next.js
          </Link>
        </div>

        <Link
          href="https://estevamsouza.com.br"
          target="_blank"
          className="underline underline-offset-2"
        >
          estevamsouza.com.br
        </Link>
      </Layout>
    </footer>
  );
};

export default Footer;
