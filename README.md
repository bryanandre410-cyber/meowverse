# MEOW.UNIVERSE

Fan site independente dedicado ao conteúdo público de `@miumiu__cat`. Não é um site oficial e não possui vínculo com a criadora.

## Requisitos

- Node.js 20 ou superior
- npm
- MySQL/MariaDB para desenvolvimento local, ou uma conexão Neon PostgreSQL

## Desenvolvimento local

1. Copie `.env.example` para `.env`.
2. Para usar o MySQL local, preencha `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD` e `MYSQL_DATABASE`. Para usar Neon localmente, preencha `DATABASE_URL`; essa variável tem prioridade sobre MySQL.
3. Inicie o backend em um terminal:

   ```bash
   npm run server
   ```

4. Inicie a interface em outro terminal:

   ```bash
   npm run dev
   ```

O backend cria as tabelas necessárias na primeira inicialização. O Vite encaminha as chamadas da API para `http://localhost:4173`.

## Vercel e Neon PostgreSQL

1. Conecte a integração Neon ao projeto Vercel e selecione o ambiente de produção e os previews desejados.
2. Em **Settings → Environment Variables**, configure `ADMIN_USERNAME`, `ADMIN_PASSWORD` e `JWT_SECRET` para cada ambiente. A integração fornece a URL do banco (`DATABASE_URL` ou uma variável PostgreSQL equivalente).
3. Faça um novo deploy. O esquema das tabelas é criado automaticamente na primeira chamada à API.

O frontend é compilado como site estático do Vite, e as rotas do Express são atendidas por uma Vercel Function. Mensagens, votos e fan arts passam a ser persistidos no Neon; no Vercel, os dados das imagens ficam no PostgreSQL e o limite de envio é 4 MB por arquivo.

O MySQL local continua disponível para desenvolvimento. Os dados já existentes nele **não são copiados automaticamente** para o Neon; faça uma migração separada se precisar preservá-los.

## Imagens do site

Coloque imagens próprias ou autorizadas em `public/images/`. O arquivo principal usado na página inicial é `public/images/hero.jpg`.

## Build local

```bash
npm run build
npm run preview
```
