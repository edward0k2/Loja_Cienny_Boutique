# 🛍️ Cyenny Boutique — Documentação do Projeto

Projeto de e-commerce boutique religiosa construído com **React + Tailwind CSS** e API/backend da loja.

---

## 📁 Estrutura de Arquivos

```
src/
├── pages/
│   ├── Home.jsx           → Página inicial (hero + produtos em destaque)
│   ├── Camisetas.jsx      → Página de listagem de camisetas com filtros
│   ├── Chaveiros.jsx      → Página de listagem de chaveiros
│   └── ProductDetail.jsx  → Página de detalhe de produto
│
├── components/
│   ├── Layout.jsx         → Layout global (navbar + footer + carrinho)
│   ├── Navbar.jsx         → Barra de navegação superior
│   ├── Footer.jsx         → Rodapé do site
│   ├── HeroSection.jsx    → Seção hero da página inicial
│   ├── ProductCard.jsx    → Card de produto reutilizável
│   └── CartDrawer.jsx     → Gaveta lateral do carrinho
│
├── entities/
│   ├── Product.json       → Schema do produto (campos, tipos, categorias)
│   └── CartItem.json      → Schema do item do carrinho
│
├── App.jsx                → Roteamento principal da aplicação
├── index.css              → Variáveis de cores e fontes (design tokens)
└── tailwind.config.js     → Configuração de tema Tailwind
```

---

## 🎨 Onde Modificar Cada Coisa

### 🔤 Nome / Marca / Logo
| O que mudar | Arquivo | O que editar |
|---|---|---|
| Logo da navbar | `components/Navbar.jsx` | URL da `<img src="...">` dentro do `<Link to="/">` |
| Logo do footer | `components/Footer.jsx` | URL da `<img src="...">` na div Brand |
| Título do site | `index.html` | `<title>...</title>` |

---

### 🎨 Cores e Fontes
**Arquivo:** `index.css`
- `--accent` → Cor de destaque (rosa/vermelho) — usada em botões e links
- `--background` → Cor de fundo geral
- `--foreground` → Cor do texto principal
- `--primary` → Cor primária (bege/marrom)
- `--font-heading` → Fonte dos títulos (Cormorant Garamond)
- `--font-body` → Fonte do corpo (Inter)

Para trocar as fontes, edite o `@import url(...)` no topo do `index.css` e altere as variáveis `--font-heading` e `--font-body`.

---

### 📱 Navbar
**Arquivo:** `components/Navbar.jsx`
```
Linha ~12  → useEffect: busca o usuário logado
Linha ~20  → navLinks: array com os links do menu (label + path)
Linha ~30  → handleLogin / handleLogout: ações de autenticação
Linha ~45  → <header>: altura e estilo da navbar (h-20, backdrop-blur)
Linha ~55  → <img>: logo — altere o src para mudar a logo
Linha ~65  → Desktop Nav: links visíveis no desktop
Linha ~85  → Botão do carrinho com contador
Linha ~100 → Botão de login/logout
Linha ~115 → Menu mobile (hambúrguer)
```

---

### 🦶 Footer
**Arquivo:** `components/Footer.jsx`
```
Linha ~8   → <img>: logo do footer
Linha ~18  → Links de navegação (Início, Camisetas, Chaveiros)
Linha ~30  → Botão WhatsApp — altere o número em href="https://wa.me/558792536500"
Linha ~38  → Link Instagram — altere a URL
Linha ~50  → Créditos de desenvolvedor (GitHub + LinkedIn)
Linha ~58  → Texto de copyright — altere o ano e nome
```

---

### 🏠 Página Inicial (Home)
**Arquivo:** `pages/Home.jsx`
```
Linha ~10  → useEffect: carrega os 6 últimos produtos
Linha ~18  → addToCart: função de adicionar ao carrinho
Linha ~35  → <HeroSection />: seção hero
Linha ~50  → "Nossa Coleção": título da grade de produtos
Linha ~70  → Grid de produtos: quantidade e layout
Linha ~85  → Seção "Chaveiros em breve": banner promocional
```

**Arquivo:** `components/HeroSection.jsx`
```
Linha ~5   → Texto "VISTA SUA FÉ COM ESTILO"
Linha ~15  → Título principal "Cyenny Boutique"
Linha ~25  → Subtítulo / descrição da marca
Linha ~35  → Botão CTA "ENTRAR NA COLEÇÃO"
Linha ~55  → <img>: imagem hero — altere o src
Linha ~70  → Card flutuante "Coleção 2026" — texto e preço de destaque
```

---

### 👕 Página de Camisetas
**Arquivo:** `pages/Camisetas.jsx`
```
Linha ~8   → Estados dos filtros (busca, tamanhos, cores, modelos, preço)
Linha ~20  → useEffect: carrega produtos da categoria 'camiseta'
Linha ~28  → allSizes, allColors, maxPrice, MODELS: dados dos filtros
Linha ~35  → filtered: lógica de filtragem dos produtos
Linha ~48  → toggleSize / toggleColor / toggleModel: funções de seleção
Linha ~52  → clearFilters: limpa todos os filtros
Linha ~55  → addToCart: adiciona produto ao carrinho
Linha ~75  → Barra de busca (input text)
Linha ~85  → Botão "Filtros" com contador de filtros ativos
Linha ~100 → Painel de filtros (tamanho, cor, modelo, preço)
Linha ~160 → Grid de produtos filtrados
```

---

### 🔑 Página de Detalhes do Produto
**Arquivo:** `pages/ProductDetail.jsx`
```
Linha ~10  → useEffect: busca produto pelo ID da URL
Linha ~18  → addToCart: valida tamanho selecionado e adiciona ao carrinho
Linha ~35  → Botão voltar para /camisetas
Linha ~50  → Imagem do produto (lado esquerdo)
Linha ~65  → Nome, categoria, cor e preço
Linha ~75  → Descrição do produto
Linha ~85  → Seletor de tamanhos
Linha ~100 → Botão "ADICIONAR AO CARRINHO"
Linha ~115 → Botão "COMPRAR VIA WHATSAPP" — altere o número
```

---

### 🛒 Carrinho
**Arquivo:** `components/CartDrawer.jsx`
```
Linha ~5   → total: cálculo do valor total
Linha ~10  → updateQuantity: aumenta/diminui quantidade
Linha ~18  → removeItem: remove item do carrinho
Linha ~25  → handleCheckout: monta mensagem e abre WhatsApp
            ⚠️ Altere o número em: wa.me/558792536500
Linha ~40  → Gaveta animada (slide da direita)
Linha ~60  → Lista de itens do carrinho
Linha ~90  → Rodapé com total e botão de finalizar
```

---

### 🏗️ Layout Global
**Arquivo:** `components/Layout.jsx`
```
Linha ~8   → loadCart: função que recarrega os itens do carrinho
Linha ~12  → useEffect: carrega o carrinho ao montar
Linha ~17  → useEffect: subscribe em tempo real às mudanças do carrinho
Linha ~25  → <Navbar>: passa cartCount e onCartOpen
Linha ~28  → <CartDrawer>: passa isOpen, onClose, cartItems, onRefresh
Linha ~30  → <Outlet>: renderiza a página atual
Linha ~31  → <Footer>: rodapé
```

---

### 🗄️ Produtos (Banco de Dados)
**Arquivo:** `entities/Product.json`
- `name` → Nome do produto
- `price` → Preço (número)
- `category` → "camiseta" ou "chaveiro"
- `model` → "feminino", "adulto" ou "infantil"
- `sizes` → Array de tamanhos (ex: ["P", "M", "G", "GG"])
- `color` → Cor do produto
- `image_url` → URL da imagem
- `in_stock` → true/false (em estoque)

---

### 🔗 Rotas da Aplicação
**Arquivo:** `App.jsx`
```
/           → pages/Home.jsx
/camisetas  → pages/Camisetas.jsx
/chaveiros  → pages/Chaveiros.jsx
/produto/:id → pages/ProductDetail.jsx
```

Para adicionar uma nova página: crie o arquivo em `pages/`, importe em `App.jsx` e adicione uma `<Route>`.

---

### 📞 Número do WhatsApp
Procure por `wa.me/558792536500` e substitua pelo seu número real com DDD e código do país (55 para Brasil):
- `components/CartDrawer.jsx` → finalização do pedido
- `pages/ProductDetail.jsx` → botão "Comprar via WhatsApp"
- `components/Footer.jsx` → link de contato

---

## 🚀 Como Publicar no GitHub

### 1. Instale o Git
Baixe em: https://git-scm.com/downloads

### 2. Configure o Git (primeira vez)
```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
```

### 3. Crie um repositório no GitHub
- Acesse https://github.com/new
- Dê um nome (ex: `cyenny-boutique`)
- Clique em **Create repository**

### 4. Faça o upload do projeto
```bash
# Na pasta do projeto:
git init
git add .
git commit -m "primeiro commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/cyenny-boutique.git
git push -u origin main
```

### 5. Para atualizações futuras
```bash
git add .
git commit -m "descrição da mudança"
git push
```

---

## ▲ Como Publicar no Vercel

### Opção 1: Via GitHub (recomendado)
1. Acesse https://vercel.com e faça login com sua conta GitHub
2. Clique em **Add New → Project**
3. Selecione o repositório `cyenny-boutique`
4. Configure:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Clique em **Deploy**
6. Pronto! Sua loja estará no ar em segundos ✅

### Opção 2: Via CLI (linha de comando)
```bash
# Instale o Vercel CLI
npm install -g vercel

# Na pasta do projeto:
vercel

# Siga as instruções no terminal
# Na primeira vez, fará login e vinculará o projeto
```

### 🔄 Deploy automático
Toda vez que você fizer `git push` para a branch `main`, o Vercel irá automaticamente republicar o site.

---

## 🛠️ Como Rodar Localmente

```bash
# Instalar dependências
npm install

# Rodar em modo de desenvolvimento
npm run dev

# Gerar build de produção
npm run build
```

---

## 📌 Tecnologias Utilizadas
- **React 18** — biblioteca de UI
- **Vite** — bundler e servidor de desenvolvimento
- **Tailwind CSS** — estilização utilitária
- **Framer Motion** — animações
- **Cliente de API** — banco de dados, autenticação e integrações com o backend
- **React Router DOM** — roteamento
- **Lucide React** — ícones
- **Sonner** — notificações toast

---

*Desenvolvido por [Jesus Eduardo](https://github.com/edward0k2) • [LinkedIn](https://www.linkedin.com/in/jesus-eduardo-pereira/)*
