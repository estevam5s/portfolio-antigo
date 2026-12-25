<div align="center">

<img src="docs/marca/logo.svg" alt="Logo: Portfólio de Estevam Souza" width="120" />

# Portfólio de Estevam Souza: projetos, carreira e textos

**Projetos, experiência e artigos num site animado que se atualiza sozinho.**

Portfólio em Next.js 14 com Tailwind CSS e Framer Motion. Mostra o perfil, a carreira, os projetos, os posts e os artigos cadastrados no painel do site pessoal.

🔗 **Site:** [portfolio-estevam.vercel.app](https://portfolio-estevam.vercel.app) · **Site principal:** [www.estevamsouza.com.br](https://www.estevamsouza.com.br)

> 🤝 **Vai continuar o projeto (você ou outro agente/dev)?** O conteúdo não se edita aqui, e sim no painel do site pessoal. Rode `npm run reserva` antes de publicar, para a cópia de segurança do conteúdo ir junto.

<br/>

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![MCP](https://img.shields.io/badge/MCP-142220?style=for-the-badge&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## 📑 Sumário

1. [O que é](#-o-que-é)
2. [É um SaaS ou Micro-SaaS?](#-é-um-saas-ou-micro-saas)
3. [Visão geral em números](#-visão-geral-em-números)
4. [Como funciona](#-como-funciona)
5. [Visão geral](#-visão-geral)
6. [De onde vem o conteúdo](#-de-onde-vem-o-conteúdo)
7. [Comandos](#-comandos)
8. [Estrutura de pastas](#-estrutura-de-pastas)
9. [Perguntas frequentes](#-perguntas-frequentes)
10. [Licença](#-licença)

---

## 🎯 O que é

Portfólio de Estevam Souza em Next.js 14, Tailwind CSS e Framer Motion. Perfil, carreira, projetos, posts e artigos vêm do painel do site pessoal por MCP e aparecem em até um minuto.

---

## 🏷 É um SaaS ou Micro-SaaS?

Site pessoal ou institucional, aberto a qualquer visitante. Não tem planos nem cobrança.

---

## 📊 Visão geral em números

| Item | Quantidade |
|---|---|
| Arquivos no repositório | 83 |
| Linhas de código | 3.098 |
| Linguagens principais | JavaScript, CSS, JavaScript (módulos) |

Contagem de 25/12/2026, sem dependências nem arquivos gerados pela instalação.

---

## ⚡ Como funciona

```mermaid
flowchart LR
  A[Painel do site pessoal] -- MCP público, só leitura --> B[Este site]
  R[Reserva guardada no repositório] -. se o painel não responder .-> B
  B --> V[Visitante]
```

1. O conteúdo é editado no painel de `www.estevamsouza.com.br`.
2. Este site lê o painel pelo MCP público, que só permite leitura. A mudança aparece em até um minuto.
3. Se o painel não responder, o site usa a última reserva salva. `/api/estado` diz de onde veio o conteúdo.

---

## 🔎 Visão geral

https://portfolio-estevam.vercel.app

Next.js 14, Tailwind, Framer Motion. Perfil, carreira, projetos, posts e artigos do painel (/admin/work, /admin/career, /admin/blog).

---

## 📌 De onde vem o conteúdo

O site lê o MCP público `https://www.estevamsouza.com.br/api/mcp/publico` (só leitura, só o que está publicado), pelas ferramentas: perfil, curriculo, projetos, projeto, posts, paginas.
O que muda no painel aparece aqui em até um minuto. Se o painel sair do ar, o site usa a última cópia que leu ou `src/lib/reserva.json`.
`/api/estado` diz de onde veio a última leitura (`mcp`, `copia` ou `reserva`) e alimenta a tela Sites ligados do painel.

O conteúdo que ficava nos arquivos está guardado em `conteudo-antigo/`. Ele não entra no site.

---

## ⌨ Comandos

```bash
npm install
npm run dev
npm run reserva   # atualiza a cópia de reserva antes de publicar
../publicar-vercel.sh portfolio
```

`PAINEL_MCP` troca o endereço do painel, para testar localmente.

---

## 📁 Estrutura de pastas

```text
src/              páginas, componentes e a leitura do painel
scripts/          gera a reserva do conteúdo
public/           imagens e ícones
conteudo-antigo/  textos da versão anterior, guardados como histórico
doc/              anotações do projeto
```

---

## ❓ Perguntas frequentes

**Onde eu mudo um projeto?**
No painel do site pessoal, em `/admin/work`. Não é preciso publicar este projeto de novo.

**E se o painel sair do ar?**
O site continua de pé com a reserva que foi salva na última publicação.

**O push no GitHub publica o site?**
Não. A publicação é feita pela linha de comando da Vercel.

**Por que o repositório se chama portfolio-antigo?**
O portfólio principal hoje é o site pessoal. Este segue no ar, com os mesmos dados.

---

## 📄 Licença

Veja o arquivo [LICENSE](LICENSE.md).

---

<div align="center">

Feito por [Estevam Souza](https://www.estevamsouza.com.br)

</div>
