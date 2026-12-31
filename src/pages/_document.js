import { Html, Head, Main, NextScript } from "next/document";
import { ABERTURA } from "@/lib/abertura";
import Script from "next/script";

export default function Document() {
  return (
    <Html lang="pt-BR">
      <Head />
      <body>
        <Script id="theme-switcher" strategy="beforeInteractive">
        {`
 if (
  localStorage.getItem('theme') === 'dark' ||
  (!('theme' in localStorage) &&
    window.matchMedia('(prefers-color-scheme: dark)').matches)
) {
  document.documentElement.classList.add('dark');
} else {
  document.documentElement.classList.remove('dark');
}
  `}
        </Script>
        <div dangerouslySetInnerHTML={{ __html: ABERTURA }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
