# Flavoro — app de delivery

Aplicativo de delivery em pt-BR: **30 restaurantes**, **450 pratos** em 13 cozinhas
diferentes e **cupons de desconto que valem de verdade no checkout**. São 12 telas
navegáveis — home, restaurante, prato, carrinho, pagamento, acompanhamento, busca,
ofertas, favoritos, pedidos e perfil.

**No ar:** https://flavoro-delivery-three.vercel.app

React 19 + Vite + TypeScript, CSS puro com tokens de design. Sem backend: o catálogo
é estático e o estado do cliente (carrinho, favoritos, cupom, pedido em andamento)
vive no `localStorage`.

## Rodando

```bash
npm install
npm run dev
```

- `npm run dev` — servidor de desenvolvimento (http://localhost:5173)
- `npm run build` — checagem de tipos + build de produção em `dist/`
- `npm run preview` — serve o build
- `npm run lint` — ESLint (typescript-eslint + react-hooks + react-refresh)

## Catálogo

30 restaurantes, cada um com 15 itens de cardápio — do prato principal à bebida e
sobremesa. As cozinhas cobrem o que se pede de verdade num app de delivery:

| Cozinha       | Restaurantes                                          |
| ------------- | ----------------------------------------------------- |
| Hambúrguer    | Burger House, Rei do Smash, Black Bun Burger          |
| Pizza         | Pizza Palace, Forno di Napoli, Pizzaria do Bairro     |
| Japonesa      | Sushi World, Sakura Temaki, Tokyo Ramen House         |
| Italiana      | The Pasta Bowl, Trattoria Bellini, Nonna Rosa         |
| Brasileira    | Sabor da Fazenda, Tempero Mineiro, Casa do Norte      |
| Marmitex      | Marmitex Express, Quentinha do Zé, Marmita Fit        |
| Árabe         | Cedro do Líbano, Shawarma House, Esfiha e Cia         |
| Mexicana      | Taco Loco, Cantina Guacamole                          |
| Asiática      | Wok Express, Bangkok Thai                             |
| Saudável      | Healthy Bites, Green Bowl                             |
| Churrasco     | Boi na Brasa                                          |
| Frutos do Mar | Maré Alta                                             |
| Doces         | Doce Encanto                                          |

Cada restaurante tem taxa de entrega própria, valor mínimo para entrega grátis,
endereço, horário de funcionamento e, quando há promoção da casa, um selo.

## Cupons

Os cupons não são enfeite de vitrine: a mesma lista que aparece em **Ofertas** é a
que o carrinho valida. São três tipos de regra:

| Código            | Regra                                          |
| ----------------- | ---------------------------------------------- |
| `BEMVINDO50`      | 50% de desconto, teto de R$50, mínimo R$70     |
| `SABOR40`         | 40% de desconto, teto de R$40, mínimo R$100    |
| `FRETE15`         | Entrega grátis em pedidos acima de R$75        |
| `PIZZA25`         | 25% só em itens de pizzaria, teto R$30         |
| `SUSHI20`         | 20% só em restaurantes japoneses, teto R$35    |
| `BURGER15`        | R$15 fixos, só em hamburguerias, mínimo R$55   |
| `MARMITA10`       | R$10 fixos, só em marmitex, mínimo R$40        |
| `PRIMEIRAENTREGA` | Entrega grátis, sem valor mínimo               |

O cupom pode ser digitado no carrinho ou no pagamento, escolhido entre os sugeridos
abaixo do campo, ou aplicado direto da tela de Ofertas pelo botão **Usar**. A
validação (`src/lib/coupon.ts`) é uma função pura que recebe código, itens e taxa de
entrega e devolve ou o desconto ou o motivo da recusa, em português:

- código inexistente;
- subtotal abaixo do mínimo — a mensagem diz quanto falta;
- cupom restrito a uma cozinha que não está no carrinho;
- entrega que já estava grátis.

Cupons restritos incidem só sobre a parte elegível do carrinho, e o desconto nunca
passa do valor realmente pedido. O cupom aplicado é reavaliado a cada mudança do
carrinho: se você remove itens e o pedido cai abaixo do mínimo, o desconto para de
valer e o campo explica por quê — voltando sozinho quando o carrinho crescer de novo.

## Telas e rotas

| Tela                | Rota                 |
| ------------------- | -------------------- |
| Home                | `/`                  |
| Restaurante         | `/restaurante/:id`   |
| Detalhe do prato    | `/prato/:id`         |
| Carrinho            | `/carrinho`          |
| Pagamento           | `/pagamento`         |
| Pedido confirmado   | `/pedido-confirmado` |
| Acompanhar pedido   | `/acompanhar`        |
| Busca               | `/buscar?q=`         |
| Ofertas             | `/ofertas`           |
| Restaurantes salvos | `/favoritos`         |
| Pedidos             | `/pedidos`           |
| Perfil              | `/perfil`            |

A barra inferior aparece em `/`, `/buscar`, `/pedidos`, `/favoritos` e `/perfil`.

## Estrutura

```
src/
  components/         moldura do app, barra inferior, toast, cupom, ícones
  data/
    images.ts         URLs das fotos, agrupadas por cozinha
    restaurants.ts    os 30 restaurantes, com taxa, mínimo, endereço e horário
    menus.ts          os 450 itens de cardápio, em forma de tupla
    dishes.ts         expande os cardápios em pratos, com nota e avaliações
    coupons.ts        os cupons e suas regras
    catalog.ts        agrega tudo e reexporta para as telas
  lib/
    coupon.ts         validação e cálculo do desconto
    format.ts         moeda, plural e normalização de texto para a busca
  screens/            uma pasta por tela, com o CSS ao lado
  store/AppStore.tsx  carrinho, favoritos, cupom, pedido em andamento, toasts
  styles/global.css   tokens de cor/raio/sombra, animações e utilitários
```

Os cardápios ficam em tuplas `[nome, preço, imagem, descrição, 'best'?]` em vez de
um objeto por prato: são 450 itens e a forma compacta mantém o arquivo legível.
Nota e número de avaliações são derivados de um hash do id do prato — números
estáveis entre recargas, sem precisar escrever 900 campos à mão.

## Comportamento

- **Carrinho, favoritos e cupom** ficam no `localStorage` (`flavoro:*:v2`), assim
  como o pedido em andamento — recarregar a página não perde o estado.
- **Taxa de entrega** vem do restaurante do pedido e some sozinha quando o subtotal
  passa do mínimo daquela casa; um cupom de frete grátis também zera a taxa, e o
  valor cheio aparece riscado ao lado.
- **Navegação** usa o histórico do navegador: o botão voltar funciona e cada tela
  tem URL própria (a busca carrega `?q=`).
- **Busca** ignora acentos e maiúsculas, procura por nome, cozinha e descrição do
  prato — "arabe" encontra "Árabe".
- **Pagamento** é simulado: 1,5 s de "Processando…", o carrinho é esvaziado, o cupom
  é liberado e o pedido passa a aparecer em Pedidos e Acompanhar.
- **Layout**: em telas grandes o app aparece na moldura de 390×844; no celular ocupa
  a tela inteira, sem a barra de status decorativa.

## Deploy

Publicado na Vercel a partir da branch `main` — cada push gera um novo deploy de
produção. O `vercel.json` traz o único ajuste que um SPA precisa:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

Sem ele, abrir `/carrinho` direto na barra de endereços devolveria 404: o arquivo `carrinho.html` não existe no build, e é o React Router
quem resolve a rota depois que a página carrega.

## Imagens

As fotos vêm do Unsplash por URL, organizadas por cozinha em `src/data/images.ts`.
Para uso em produção, troque por imagens próprias servidas pelo seu CDN.
