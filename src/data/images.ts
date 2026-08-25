/**
 * Fotos do catálogo.
 *
 * Todas vêm do Unsplash por URL, com os parâmetros de recorte já aplicados —
 * o mesmo padrão do protótipo. Cada chave descreve o que aparece na foto, não
 * o prato que a usa: várias receitas compartilham a mesma imagem (`friedRice`
 * serve ao yakimeshi e ao arroz biro-biro). Para produção, troque estas URLs
 * por imagens próprias servidas pelo seu CDN.
 */

const u = (id: string, w = 600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`

export const IMG = {
  // Massas e italiana
  pasta: u('1551183053-bf91a1d81141', 800),
  spaghetti: u('1481931098730-318b6f776db0'),
  pappardelle: u('1611270629569-8b357cb88da9'),
  creamyPasta: u('1626804475297-41608ea09aeb'),
  pastaSalad: u('1473093295043-cdd812d0e601'),
  garlic: u('1549931319-a545dcf3bc73'),

  // Pizza
  pizza: u('1513104890138-7c749659a591'),
  margherita: u('1574071318508-1cdbab80d002'),
  pizzaSliced: u('1565299624946-b28f40a0ae38'),
  pizzaGreens: u('1593560708920-61dd98c46a4e'),
  pitaPizza: u('1615719413546-198b25453f85'),

  // Hambúrguer e lanches
  burger: u('1568901346375-23c9450c58cd'),
  cheeseburger: u('1550547660-d9450f859349', 800),
  burgerBig: u('1571091718767-18b5b1457add'),
  burgerEgg: u('1550317138-10000687a72b'),
  burgerFries: u('1561758033-d89a9ad46330'),
  chickenSandwich: u('1606755962773-d324e0a13086'),
  panini: u('1528735602780-2552fd46c7af'),
  fries: u('1573080496219-bb080dd4f877'),
  onionRings: u('1639024471283-03518883512d'),
  friedChicken: u('1626645738196-c2a7c87a8f58'),

  // Japonesa e asiática
  sushi: u('1579584425555-c3ce17fd4351'),
  sushiRolls: u('1553621042-f6e147245754'),
  noodles: u('1614563637806-1d0e645e0940'),
  yakisoba: u('1585032226651-759b368d7246'),
  dimSum: u('1563245372-f21724e3856d'),
  springRolls: u('1541014741259-de529411b96a'),
  friedRice: u('1603133872878-684f208fb84b'),

  // Carnes e churrasco
  churrasco: u('1555939594-58d7cb561ad1'),
  ribs: u('1544025162-d76694265947'),
  beefSlices: u('1504674900247-0877df9cc836'),
  grilledChicken: u('1476224203421-9ac39bcb3327'),

  // Brasileira, marmitex e caldos
  mealPrep: u('1543353071-873f17a7a088'),
  riceChicken: u('1631515243349-e0cb75fb8d3a'),
  shrimpStew: u('1559847844-5315695dadae'),

  // Árabe e mexicana
  arabPlatter: u('1633945274405-b6c8069047b0'),
  samosa: u('1601050690597-df0568f70950'),
  tacos: u('1552332386-f8dd00dc2f85'),

  // Saudável
  salad: u('1546069901-ba9599a7e63c'),
  saladPlate: u('1540189549336-e6e99c3679fe'),
  bowlVeggie: u('1512621776951-a57141f2eefd'),

  // Doces, café da manhã e bebidas
  dessert: u('1571877227200-a0d98ea607e9'),
  cakeSlice: u('1565958011703-44f9829ba187'),
  pancakes: u('1567620905732-2d1ec7ab7445'),
  frenchToast: u('1484723091739-30a097e8f929'),
  drink: u('1621263764928-df1444c5e859'),

  // Ambientes (capas de restaurante)
  diningTable: u('1414235077428-338989a2e8c0'),
  restaurantRoom: u('1517248135467-4c7edcad34c4'),
  sharedTable: u('1466978913421-dad2ebd01d17'),
  bistro: u('1565895405227-31cffbe0cf86'),

  // Sacola do pedido confirmado
  bag: u('1571091718767-18b5b1457add', 400),
} as const

export type ImgKey = keyof typeof IMG
