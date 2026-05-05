# Loja — Cyenny Boutique

E-commerce em **React + Vite + Tailwind CSS**.

## Desenvolvimento local

1. Clone o repositório
2. `npm install`
3. Crie um arquivo `.env.local` na raiz com as variáveis da API da loja:

```
VITE_LOJA_APP_ID=seu_app_id
VITE_LOJA_APP_BASE_URL=https://sua-api.exemplo.com
VITE_LOJA_FUNCTIONS_VERSION=
```

O `VITE_LOJA_APP_BASE_URL` é usado pelo Vite em desenvolvimento para fazer **proxy** de `/api` e `/ws-user-apps` (HTTP + WebSocket) para o backend.

4. `npm run dev`

## Scripts

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run lint` — ESLint
- `npm run preview` — pré-visualização do build

## Publicação

Configure o host de sua escolha para servir a pasta `dist` gerada por `npm run build`.
