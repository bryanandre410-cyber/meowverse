# MEOW UNIVERSE

Fan site independente dedicado ao conteúdo público de `@miumiu__cat`. Não é um site oficial e não possui vínculo com a criadora.

## Requisitos
- Node.js 18 ou superior
- npm

## Executar no Antigravity ou terminal

1. Extraia a pasta do projeto.
2. Abra a pasta `meow-universe` no Antigravity.
3. Abra o terminal integrado.
4. Execute:

```bash
npm install
npm run dev
```

5. Abra o endereço local exibido pelo Vite (normalmente `http://localhost:5173`).

## Imagens

Coloque apenas imagens próprias, autorizadas ou cujo uso tenha sido permitido em `public/images/`.

Nomes esperados:
- `hero.jpg`
- `cosplay-01.jpg`
- `cosplay-02.jpg`
- `cosplay-03.jpg`
- `character-01.jpg`
- `character-02.jpg`
- `moment-01.jpg`

A imagem principal `hero.jpg` ainda precisa ser conectada no componente `src/App.jsx`, substituindo o bloco `.hero-image-placeholder` por uma tag `<img src="/images/hero.jpg" ... />`.

## Personalização

- Link do TikTok: constante `TIKTOK_URL` em `src/App.jsx`.
- Itens da galeria: array `gallery` em `src/App.jsx`.
- Cores e layout: variáveis no início de `src/styles.css`.

## Build de produção

```bash
npm run build
npm run preview
```
