// Seções do mercado, na ordem de um percurso comum, e palavras que indicam cada uma.
// A seção de um item novo é escolhida pela primeira palavra do nome que aparecer aqui.
(typeof window !== "undefined" ? window : globalThis).CATEGORIAS = [
  { id: "hortifruti", nome: "Hortifrúti", palavras: "banana maca laranja limao tomate cebola alho batata cenoura alface couve fruta verdura legume mamao abacate uva melancia melao pimentao chuchu abobora mandioca macaxeira aipim coentro cheiro-verde cebolinha salsa manga abacaxi morango pepino beterraba repolho brocolis acerola goiaba maracuja quiabo maxixe vinagreira" },
  { id: "padaria", nome: "Padaria", palavras: "pao paes bolo biscoito bolacha torrada rosca bisnaguinha croissant" },
  { id: "carnes", nome: "Carnes e peixes", palavras: "carne frango peixe linguica salsicha bife picanha costela file peito coxa sobrecoxa camarao bacon calabresa hamburguer moida patinho alcatra acem musculo charque tilapia pescada sardinha-fresca figado" },
  { id: "frios", nome: "Frios, laticínios e ovos", palavras: "leite queijo iogurte manteiga margarina requeijao creme nata mussarela muçarela presunto mortadela peito-de-peru ovo ovos coalhada" },
  { id: "mercearia", nome: "Mercearia", palavras: "arroz feijao macarrao espaguete acucar sal cafe oleo farinha fuba molho extrato milho aveia achocolatado tempero vinagre azeite sardinha atum cuscuz flocao granola mel geleia ervilha seleta maionese ketchup mostarda gelatina leite-condensado creme-de-leite tapioca goma" },
  { id: "bebidas", nome: "Bebidas", palavras: "agua refrigerante refri suco cerveja vinho guarana coca energetico cha" },
  { id: "congelados", nome: "Congelados", palavras: "sorvete congelado congelada pizza lasanha nuggets polpa empanado" },
  { id: "limpeza", nome: "Limpeza", palavras: "detergente sabao amaciante desinfetante sanitaria esponja vassoura alvejante multiuso saco lixo papel-toalha limpador cloro rodo pano" },
  { id: "higiene", nome: "Higiene", palavras: "sabonete shampoo xampu condicionador pasta creme-dental escova papel-higienico desodorante absorvente fralda cotonete fio-dental barbeador" },
  { id: "pets", nome: "Pets", palavras: "racao areia petisco" },
  { id: "outros", nome: "Outros", palavras: "" },
];

// Nos testes (Node), a lista também pode ser lida com require().
if (typeof module !== "undefined" && module.exports) module.exports = globalThis.CATEGORIAS;
