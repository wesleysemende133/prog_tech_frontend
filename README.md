# Prog Tech Solution Store: frontend

Loja online da **Prog Tech Solution**. React + Vite + TypeScript, a consumir a API Go (`loja-hex`).

## Requisitos
- Node.js 20 ou superior
- Backend a correr em http://localhost:8080 (veja o README do `loja-hex`)

## Correr
```bash
cp .env.example .env
npm install
npm run dev          # http://localhost:5173
```
O Vite encaminha `/api` para o backend, por isso não há problemas de CORS em desenvolvimento.

## Produtos de demonstração
Com o backend e a base de dados a correr, crie uma conta em **Criar conta > Quero vender** e depois,
na pasta `loja-hex`:
```bash
docker compose exec -T db psql -U loja -d loja < ../loja-web/seed/demo_products.sql
```
Os 9 produtos (nomes e preços fictícios) aparecem na landing page e na loja.

## Páginas
| Rota | Página |
|---|---|
| `/` | Landing page (herói, categorias, novidades, sobre, perguntas, contacto) |
| `/loja` | Catálogo com pesquisa e filtro por categoria |
| `/produto/:id` | Detalhe do produto |
| `/carrinho` | Carrinho e finalização de compra |
| `/entrar`, `/criar-conta` | Autenticação em ecrã dividido |
| `/pedidos` | Os meus pedidos (precisa de login) |
| `/vender` | Publicar produto (vendedor ou admin) |

## Estrutura
```
src/
├── api/          cliente HTTP, tipos e chamadas à API
├── auth/         sessão JWT
├── cart/         carrinho (localStorage)
├── components/   Layout, Logo, Art (ilustrações SVG), Icons, ProductCard, Stepper, AuthShell...
├── content/      landing.ts: textos e contactos EDITÁVEIS
├── lib/          dinheiro, categorias, config (nome da loja), erros
├── pages/        Landing, Home (loja), ProductDetail, Cart, Login, Register, Orders, SellerNewProduct
└── styles.css    tokens de design e estilos
```

## Antes de publicar: substitua os textos de exemplo
Em `src/content/landing.ts`:
- `CONTACT`: WhatsApp, telefone, email e morada são **fictícios**.
- `BENEFITS` e `FAQ`: confirme que correspondem às políticas reais (entrega, pagamento, garantia).

O nome da loja e da empresa estão em `src/lib/config.ts`.

## Identidade visual
- Cores: cobalto `#2340F0` (ações), amarelo-sol `#FFC72C` (destaque), tinta `#0E1330`, névoa `#F1F3FA`.
- Tipografia: Sora (títulos) e DM Sans (texto), incluídas no pacote, sem pedidos a serviços externos.
- Produtos sem fotografia mostram uma ilustração por categoria (`components/Art.tsx`).
  Para usar fotografias, o vendedor indica o endereço da imagem ao publicar.

## Como o frontend usa as garantias do backend
- **Idempotência**: o checkout envia `Idempotency-Key`; repetir após falha de rede não duplica o pedido.
- **Rate limit (429)** e **sistema ocupado (503)**: mensagens claras, com o tempo de espera.
- **Token expirado (401)**: a sessão termina automaticamente.
- **Preços**: o total do carrinho é indicativo; o servidor recalcula-o sempre.

## Build de produção
```bash
npm run build        # gera dist/
```
Se a API estiver noutro domínio, defina `VITE_API_URL` antes do build.
# prog_tech_frontend
