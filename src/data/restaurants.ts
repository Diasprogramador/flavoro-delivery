/**
 * Restaurantes do Flavoro.
 *
 * `cuisine` é a chave usada pelas categorias da home, pelos filtros da busca e
 * pelas regras de cupom (um cupom pode valer só para pizzarias, por exemplo).
 * `fee` é a taxa de entrega em reais e `freeFrom` o subtotal a partir do qual
 * o próprio restaurante entrega de graça.
 */

import type { ImgKey } from './images'

export type Cuisine =
  | 'hamburguer'
  | 'pizza'
  | 'japonesa'
  | 'italiana'
  | 'brasileira'
  | 'marmitex'
  | 'arabe'
  | 'mexicana'
  | 'asiatica'
  | 'saudavel'
  | 'churrasco'
  | 'frutos-do-mar'
  | 'doces'

export interface Restaurant {
  id: string
  name: string
  cuisine: Cuisine
  tags: string
  rating: string
  reviews: string
  eta: string
  /** Taxa de entrega do restaurante, em reais. */
  fee: number
  /** Subtotal a partir do qual a entrega sai de graça. */
  freeFrom: number
  imgKey: ImgKey
  address: string
  hours: string
  /** Selo exibido na tela do restaurante, quando há promoção própria. */
  badge?: string
}

/** Nome amigável de cada cozinha, usado em categorias, chips e cupons. */
export const cuisineLabel: Record<Cuisine, string> = {
  hamburguer: 'Hambúrguer',
  pizza: 'Pizza',
  japonesa: 'Japonesa',
  italiana: 'Italiana',
  brasileira: 'Brasileira',
  marmitex: 'Marmitex',
  arabe: 'Árabe',
  mexicana: 'Mexicana',
  asiatica: 'Asiática',
  saudavel: 'Saudável',
  churrasco: 'Churrasco',
  'frutos-do-mar': 'Frutos do Mar',
  doces: 'Doces',
}

export const restaurants: Restaurant[] = [
  { id: 'r1', name: 'Burger House', cuisine: 'hamburguer', tags: 'Hambúrguer · Americana', rating: '4.8', reviews: '2.4k', eta: '30–40 min', fee: 6.9, freeFrom: 80, imgKey: 'cheeseburger', address: 'Rua Augusta, 412 · Consolação', hours: '11:00 – 23:30', badge: '20% OFF até R$25 nos combos' },
  { id: 'r2', name: 'Rei do Smash', cuisine: 'hamburguer', tags: 'Smash Burger · Artesanal', rating: '4.9', reviews: '3.1k', eta: '25–35 min', fee: 7.9, freeFrom: 90, imgKey: 'burgerEgg', address: 'Rua Aspicuelta, 88 · Vila Madalena', hours: '18:00 – 01:00', badge: 'Combo duplo com fritas' },
  { id: 'r3', name: 'Black Bun Burger', cuisine: 'hamburguer', tags: 'Hambúrguer · Pão preto', rating: '4.6', reviews: '1.3k', eta: '35–45 min', fee: 8.9, freeFrom: 100, imgKey: 'burgerFries', address: 'Av. Rebouças, 2030 · Pinheiros', hours: '18:00 – 00:00' },
  { id: 'r4', name: 'Pizza Palace', cuisine: 'pizza', tags: 'Pizza · Forno a lenha', rating: '4.7', reviews: '1.9k', eta: '35–45 min', fee: 5.9, freeFrom: 90, imgKey: 'pizza', address: 'Rua Teodoro Sampaio, 1500 · Pinheiros', hours: '18:00 – 23:59', badge: 'Segunda a quarta: duas pizzas grandes' },
  { id: 'r5', name: 'Forno di Napoli', cuisine: 'pizza', tags: 'Pizza napolitana · Italiana', rating: '4.9', reviews: '2.2k', eta: '40–55 min', fee: 9.9, freeFrom: 120, imgKey: 'margherita', address: 'Rua Bela Cintra, 940 · Jardins', hours: '18:30 – 23:30', badge: 'Massa de fermentação natural' },
  { id: 'r6', name: 'Pizzaria do Bairro', cuisine: 'pizza', tags: 'Pizza · Broto e família', rating: '4.4', reviews: '860', eta: '30–40 min', fee: 4.9, freeFrom: 70, imgKey: 'pizzaSliced', address: 'Rua Cardeal Arcoverde, 210 · Pinheiros', hours: '18:00 – 23:00' },
  { id: 'r7', name: 'Sushi World', cuisine: 'japonesa', tags: 'Sushi · Japonesa', rating: '4.7', reviews: '1.8k', eta: '25–35 min', fee: 7.9, freeFrom: 110, imgKey: 'sushi', address: 'Rua dos Pinheiros, 601 · Pinheiros', hours: '11:30 – 23:00', badge: 'Combinados montados na hora' },
  { id: 'r8', name: 'Sakura Temaki', cuisine: 'japonesa', tags: 'Temaki · Poke · Japonesa', rating: '4.6', reviews: '1.4k', eta: '20–30 min', fee: 5.9, freeFrom: 80, imgKey: 'sushiRolls', address: 'Av. Brigadeiro Faria Lima, 900 · Itaim', hours: '11:00 – 22:30' },
  { id: 'r9', name: 'Tokyo Ramen House', cuisine: 'japonesa', tags: 'Ramen · Gyoza · Japonesa', rating: '4.8', reviews: '990', eta: '30–40 min', fee: 6.9, freeFrom: 95, imgKey: 'noodles', address: 'Rua Galvão Bueno, 340 · Liberdade', hours: '11:30 – 22:00', badge: 'Caldo tonkotsu de 12 horas' },
  { id: 'r10', name: 'The Pasta Bowl', cuisine: 'italiana', tags: 'Italiana · Massas · Pizza', rating: '4.7', reviews: '1.2k', eta: '30–40 min', fee: 6.9, freeFrom: 100, imgKey: 'pasta', address: 'Rua Oscar Freire, 1200 · Jardins', hours: '11:30 – 23:00', badge: 'Massa fresca feita no dia' },
  { id: 'r11', name: 'Trattoria Bellini', cuisine: 'italiana', tags: 'Trattoria · Risoto · Vinhos', rating: '4.8', reviews: '760', eta: '40–50 min', fee: 9.9, freeFrom: 130, imgKey: 'spaghetti', address: 'Rua Fradique Coutinho, 320 · Vila Madalena', hours: '12:00 – 23:00' },
  { id: 'r12', name: 'Nonna Rosa', cuisine: 'italiana', tags: 'Cantina · Lasanha · Família', rating: '4.5', reviews: '1.1k', eta: '35–50 min', fee: 7.9, freeFrom: 110, imgKey: 'pappardelle', address: 'Rua Mourato Coelho, 55 · Pinheiros', hours: '11:30 – 22:30' },
  { id: 'r13', name: 'Sabor da Fazenda', cuisine: 'brasileira', tags: 'Brasileira · Caseira', rating: '4.6', reviews: '1.5k', eta: '30–45 min', fee: 5.9, freeFrom: 75, imgKey: 'riceChicken', address: 'Rua da Consolação, 3000 · Cerqueira César', hours: '11:00 – 15:30' },
  { id: 'r14', name: 'Tempero Mineiro', cuisine: 'brasileira', tags: 'Mineira · Feijoada · Caseira', rating: '4.7', reviews: '1.7k', eta: '35–50 min', fee: 6.9, freeFrom: 80, imgKey: 'shrimpStew', address: 'Rua Vergueiro, 1420 · Paraíso', hours: '11:00 – 16:00', badge: 'Feijoada completa aos sábados' },
  { id: 'r15', name: 'Casa do Norte', cuisine: 'brasileira', tags: 'Nordestina · Carne de sol', rating: '4.5', reviews: '640', eta: '35–45 min', fee: 7.9, freeFrom: 90, imgKey: 'beefSlices', address: 'Rua do Bosque, 700 · Barra Funda', hours: '11:00 – 22:00' },
  { id: 'r16', name: 'Marmitex Express', cuisine: 'marmitex', tags: 'Marmitex · Prato feito', rating: '4.4', reviews: '2.8k', eta: '20–30 min', fee: 3.9, freeFrom: 50, imgKey: 'mealPrep', address: 'Rua Turiassu, 120 · Perdizes', hours: '10:30 – 15:00', badge: 'Marmita P, M e G até as 12h' },
  { id: 'r17', name: 'Quentinha do Zé', cuisine: 'marmitex', tags: 'Quentinha · Comida de boteco', rating: '4.3', reviews: '1.2k', eta: '20–35 min', fee: 2.9, freeFrom: 45, imgKey: 'friedRice', address: 'Rua Clélia, 890 · Lapa', hours: '10:00 – 15:00' },
  { id: 'r18', name: 'Marmita Fit', cuisine: 'marmitex', tags: 'Marmita fit · Low carb', rating: '4.6', reviews: '980', eta: '25–35 min', fee: 4.9, freeFrom: 60, imgKey: 'bowlVeggie', address: 'Av. Pompeia, 1500 · Pompeia', hours: '09:00 – 20:00', badge: 'Kit semanal com 10% OFF' },
  { id: 'r19', name: 'Cedro do Líbano', cuisine: 'arabe', tags: 'Árabe · Libanesa', rating: '4.8', reviews: '1.6k', eta: '30–40 min', fee: 6.9, freeFrom: 90, imgKey: 'arabPlatter', address: 'Rua Treze de Maio, 500 · Bela Vista', hours: '11:00 – 23:00', badge: 'Combinado árabe para dois' },
  { id: 'r20', name: 'Shawarma House', cuisine: 'arabe', tags: 'Shawarma · Kebab', rating: '4.5', reviews: '1.1k', eta: '25–35 min', fee: 5.9, freeFrom: 70, imgKey: 'pitaPizza', address: 'Rua Augusta, 2100 · Jardins', hours: '11:00 – 02:00' },
  { id: 'r21', name: 'Esfiha e Cia', cuisine: 'arabe', tags: 'Esfiha · Kibe · Árabe', rating: '4.4', reviews: '1.9k', eta: '25–40 min', fee: 4.9, freeFrom: 65, imgKey: 'samosa', address: 'Av. Celso Garcia, 2400 · Brás', hours: '11:00 – 23:30' },
  { id: 'r22', name: 'Taco Loco', cuisine: 'mexicana', tags: 'Mexicana · Tacos · Burritos', rating: '4.6', reviews: '1.3k', eta: '30–40 min', fee: 6.9, freeFrom: 85, imgKey: 'tacos', address: 'Rua Harmonia, 220 · Vila Madalena', hours: '17:00 – 00:00', badge: 'Terça do taco: 3 por R$29,90' },
  { id: 'r23', name: 'Cantina Guacamole', cuisine: 'mexicana', tags: 'Tex-Mex · Nachos', rating: '4.3', reviews: '720', eta: '35–45 min', fee: 7.9, freeFrom: 95, imgKey: 'bistro', address: 'Rua João Moura, 600 · Pinheiros', hours: '18:00 – 23:30' },
  { id: 'r24', name: 'Wok Express', cuisine: 'asiatica', tags: 'Chinesa · Yakisoba', rating: '4.5', reviews: '2.1k', eta: '20–30 min', fee: 4.9, freeFrom: 70, imgKey: 'yakisoba', address: 'Rua Barão de Iguape, 90 · Liberdade', hours: '11:00 – 22:30' },
  { id: 'r25', name: 'Bangkok Thai', cuisine: 'asiatica', tags: 'Tailandesa · Curry', rating: '4.7', reviews: '540', eta: '35–50 min', fee: 8.9, freeFrom: 110, imgKey: 'springRolls', address: 'Rua Wisard, 300 · Vila Madalena', hours: '12:00 – 22:00' },
  { id: 'r26', name: 'Healthy Bites', cuisine: 'saudavel', tags: 'Saudável · Saladas', rating: '4.6', reviews: '940', eta: '15–25 min', fee: 3.9, freeFrom: 55, imgKey: 'salad', address: 'Av. Faria Lima, 1500 · Itaim', hours: '08:00 – 21:00', badge: 'Entrega em até 25 min' },
  { id: 'r27', name: 'Green Bowl', cuisine: 'saudavel', tags: 'Vegetariana · Bowls · Vegana', rating: '4.7', reviews: '810', eta: '25–35 min', fee: 5.9, freeFrom: 70, imgKey: 'saladPlate', address: 'Rua Girassol, 410 · Vila Madalena', hours: '10:00 – 22:00' },
  { id: 'r28', name: 'Boi na Brasa', cuisine: 'churrasco', tags: 'Churrasco · Espetinhos', rating: '4.8', reviews: '2.6k', eta: '40–55 min', fee: 9.9, freeFrom: 140, imgKey: 'churrasco', address: 'Av. dos Bandeirantes, 3300 · Ibirapuera', hours: '11:00 – 23:00', badge: 'Picanha na brasa direto do fogo' },
  { id: 'r29', name: 'Maré Alta', cuisine: 'frutos-do-mar', tags: 'Frutos do mar · Peixes', rating: '4.6', reviews: '680', eta: '40–55 min', fee: 9.9, freeFrom: 130, imgKey: 'diningTable', address: 'Rua Amauri, 120 · Jardim Europa', hours: '12:00 – 22:30' },
  { id: 'r30', name: 'Doce Encanto', cuisine: 'doces', tags: 'Sobremesas · Confeitaria', rating: '4.9', reviews: '3.4k', eta: '20–30 min', fee: 4.9, freeFrom: 60, imgKey: 'cakeSlice', address: 'Rua Bela Cintra, 200 · Consolação', hours: '10:00 – 22:00', badge: 'Bolo do dia sempre fresquinho' },
]

export const getRestaurant = (id: string) => restaurants.find((r) => r.id === id)
