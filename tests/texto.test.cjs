// Testes do que o Carrinho entende do texto e da conferência dos dados. Rode com: npm test
const { test } = require("node:test");
const assert = require("node:assert/strict");
const T = require("../web/js/texto.js");

const ler = (texto) => {
  const r = T.interpretar(texto);
  return [r.nome, r.qtd, r.unidade];
};

test("entende quantidade e unidade antes ou depois do nome", () => {
  assert.deepEqual(ler("2 kg de arroz"), ["Arroz", 2, "kg"]);
  assert.deepEqual(ler("2kg feijão"), ["Feijão", 2, "kg"]);
  assert.deepEqual(ler("Café 500 g"), ["Café", 500, "g"]);
  assert.deepEqual(ler("1,5 litros de suco"), ["Suco", 1.5, "L"]);
  assert.deepEqual(ler("3 pacotes de macarrão"), ["Macarrão", 3, "pct"]);
  assert.deepEqual(ler("leite 3"), ["Leite", 3, null]);
});

test("sem número, a quantidade é 1 e o nome fica inteiro", () => {
  assert.deepEqual(ler("detergente"), ["Detergente", 1, null]);
  assert.deepEqual(ler("12 ovos"), ["Ovos", 12, null]);
  assert.deepEqual(ler("pão francês"), ["Pão francês", 1, null]);
});

test("escolhe a seção do mercado", () => {
  assert.equal(T.adivinharCategoria("Banana prata"), "hortifruti");
  assert.equal(T.adivinharCategoria("Papel higiênico"), "higiene");
  assert.equal(T.adivinharCategoria("Leite condensado"), "mercearia");
  assert.equal(T.adivinharCategoria("Leite"), "frios");
  assert.equal(T.adivinharCategoria("Tomates"), "hortifruti");
  assert.equal(T.adivinharCategoria("Sabão em pó"), "limpeza");
  assert.equal(T.adivinharCategoria("Pilhas"), "outros");
});

test("lê preços em reais", () => {
  assert.equal(T.lerNumero("6,49"), 6.49);
  assert.equal(T.lerNumero("R$ 18,90"), 18.9);
  assert.equal(T.lerNumero("1.299,90"), 1299.9);
  assert.equal(T.lerNumero("abc"), null);
  assert.equal(T.lerNumero("-3"), null);
});

let n = 0;
const novoId = () => `id${++n}`;

test("dados estranhos guardados ou importados são corrigidos ou descartados", () => {
  const d = T.limparDados({
    itens: [
      { id: "a1", nome: "Arroz", qtd: 2, unidade: "kg", preco: 6.49, categoria: "mercearia" },
      { id: "<img src=x>", nome: "Feijão", qtd: "3", unidade: "tonelada", preco: "abc", categoria: "inventada" },
      { nome: "" },
      null,
      "texto solto",
      { nome: 42 },
    ],
    historico: { arroz: { nome: "Arroz", vezes: 3, preco: 6.49 }, ruim: "x" },
    compras: [{ data: 1, itens: 2, total: 10 }, { data: "ontem" }],
  }, novoId);
  assert.equal(d.itens.length, 2);
  assert.equal(d.itens[1].id, "id1"); // id com HTML foi trocado
  assert.equal(d.itens[1].qtd, 3);
  assert.equal(d.itens[1].unidade, "un");
  assert.equal(d.itens[1].preco, null);
  assert.equal(d.itens[1].categoria, "mercearia");
  assert.deepEqual(Object.keys(d.historico), ["arroz"]);
  assert.equal(d.compras.length, 1);
});

test("nada guardado vira uma lista vazia", () => {
  assert.deepEqual(T.limparDados(null, novoId), { versao: 1, itens: [], historico: {}, compras: [] });
  assert.deepEqual(T.limparDados("lixo", novoId).itens, []);
});

test("textos longos são cortados", () => {
  const d = T.limparDados({ itens: [{ nome: "x".repeat(500) }] }, novoId);
  assert.equal(d.itens[0].nome.length, 120);
});
