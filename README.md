# Decus

Loja digital de beleza e autocuidado. Complete o brilho que é seu.

## Sobre

Decus é uma aplicação web progressiva (PWA) desenvolvida com React 19, TypeScript e Vite. Oferece uma experiência de loja virtual com catálogo de produtos, carrinho de compras, checkout, perfil do usuário e favoritos — tudo funcionando offline via service worker.

## Tecnologias

- **React 19** — biblioteca de interface
- **TypeScript** — tipagem estática
- **Vite 8** — bundler e dev server
- **react-router-dom v7** — navegação SPA
- **zustand** — gerenciamento de estado
- **vite-plugin-pwa** — service worker e manifesto
- **CSS Modules** — estilos encapsulados
- **sharp** — geração de ícones

## Instalação

```bash
npm ci
```

## Execução local

```bash
npm run dev
```

Acesse `http://localhost:5173` (ou a porta indicada no terminal).

## Build

```bash
npm run build
```

Gera os arquivos de produção em `dist/`.

## Preview

```bash
npm run preview
```

Serve o build de produção localmente.

## Lint

```bash
npm run lint
```

## Testes

```bash
npm run test
```

## PWA

A aplicação é instalável como PWA. O manifesto e o service worker são gerados automaticamente pelo `vite-plugin-pwa`.

### Ícones

Os ícones são gerados a partir da imagem oficial localizada em `public/images/íncone PWA/apple-touch-icon-180.jpeg`. As versões derivadas são armazenadas em `public/icons/`:

- `decus-icon-192.png`
- `decus-icon-512.png`
- `decus-icon-maskable-192.png`
- `decus-icon-maskable-512.png`
- `apple-touch-icon-180.png`
- `favicon-16.png`
- `favicon-32.png`
- `favicon.ico`

Para regenerar os ícones:

```bash
node scripts/generate-icons.mjs
```

### Cache

Após atualizar os ícones, limpe o cache do navegador (Chrome: DevTools > Application > Clear storage) ou reinstale o PWA para garantir que os novos ícones sejam exibidos.

## GitHub

Repositório oficial: <https://github.com/dotaedy30-bit/decus>

Branch principal: `main`.

### .gitignore

O projeto já inclui `.gitignore` com exclusão de `node_modules/`, `dist/` e arquivos temporários.

## Render

### Implantação como Site Estático

1. Crie um novo **Static Site** no Render
2. Conecte ao repositório GitHub
3. Configure:

| Campo | Valor |
|-------|-------|
| **Build Command** | `npm ci && npm run build` |
| **Publish Directory** | `dist` |

4. Para rotas SPA funcionarem após refresh:

Crie ou verifique o arquivo `public/_redirects` com:

```
/* /index.html 200
```

5. Acesse a URL fornecida pelo Render.

## Docker

O `Dockerfile` usa build em múltiplos estágios: Node.js compila a aplicação e Nginx serve somente o conteúdo de `dist`, com fallback para rotas SPA.

```bash
docker build -t decus .
docker run --rm -p 8080:80 decus
```

Depois, acesse `http://localhost:8080`.

## Estrutura do projeto

```
src/
  components/     # Componentes reutilizáveis
  context/        # Stores zustand
  data/           # Dados mockados (produtos, categorias, carrossel)
  features/       # Funcionalidades (perfil, etc.)
  pages/          # Páginas da aplicação
  services/       # Serviços (IndexedDB, etc.)
  styles/         # Estilos globais e variáveis
  types/          # Tipos TypeScript
public/
  icons/          # Ícones PWA gerados
  images/         # Imagens do catálogo e carrossel
```
