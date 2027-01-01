// O conteúdo do painel já chega limpo; esta política segura o que passar.
const csp = "default-src 'self'; script-src 'self' 'unsafe-inline' https://sistemas.estevamsouza.com.br; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob: https:; media-src 'self' https:; connect-src 'self' https://sistemas.estevamsouza.com.br; frame-src https://www.youtube-nocookie.com https://www.youtube.com; worker-src 'self' blob:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'";

/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  // O sanitize-html chama pacotes que só existem como módulo: embutidos, a função da Vercel não quebra.
  transpilePackages: ["sanitize-html", "htmlparser2", "domelementtype", "domhandler", "domutils", "dom-serializer", "entities"],
  bundlePagesRouterDependencies: true,
  experimental: { esmExternals: "loose" },
  // as imagens vêm prontas (webp) do armazenamento do painel
  images: { unoptimized: true },
  headers: async () => [{
    source: "/:p*",
    headers: [
      { key: "Content-Security-Policy", value: csp },
      { key: "Strict-Transport-Security", value: "max-age=63072000" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
    ],
  }],
}
