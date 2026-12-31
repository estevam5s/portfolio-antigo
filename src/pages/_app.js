import Footer from "@/components/Footer";
import ChatSistema from "@/components/ChatSistema";
import Navbar from "@/components/Navbar";
import "@/styles/globals.css";
import "@/styles/legal.css";
import "@fontsource-variable/montserrat";
import { AnimatePresence } from "framer-motion";
import Head from "next/head";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
  const router = useRouter();

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" type="image/svg+xml" href="/icone.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </Head>
      <div
        className="font-mont  bg-light dark:bg-dark w-full min-h-screen h-full relative overflow-x-clip"
      >
        <Navbar />
        <AnimatePresence initial={false} mode="wait">
          <Component key={router.asPath} {...pageProps} />
        </AnimatePresence>
        <Footer />
        <ChatSistema />
      </div>
    </>
  );
}
