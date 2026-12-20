// Regras de texto e dados do Carrinho, sem tela: entender "2 kg de arroz", escolher a seção do mercado
// e conferir os dados guardados ou importados. Usado pelo app (window.CarrinhoTexto) e pelos testes (require).
(function (raiz) {
  "use strict";
  const CATS = (typeof module !== "undefined" && module.exports) ? require("./categorias.js") : raiz.CATEGORIAS;
  const UNIDADES = ["un", "kg", "g", "L", "ml", "pct", "cx", "dz", "lata"];
  const SINONIMOS = {
    un: "un", und: "un", unid: "un", unidade: "un", unidades: "un",
    kg: "kg", kgs: "kg", quilo: "kg", quilos: "kg", kilo: "kg", kilos: "kg",
    g: "g", gr: "g", grama: "g", gramas: "g",
    l: "L", lt: "L", litro: "L", litros: "L",
    ml: "ml",
    pct: "pct", pc: "pct", pacote: "pct", pacotes: "pct",
    cx: "cx", caixa: "cx", caixas: "cx",
    dz: "dz", duzia: "dz", duzias: "dz",
    lata: "lata", latas: "lata",
  };

  const normalizar = (t) => String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
  const capitalizar = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const lerNumero = (t) => {
    const n = parseFloat(String(t).replace(/r\$\s*/i, "").replace(/\./g, (m, i, s) => (s.includes(",") ? "" : m)).replace(",", "."));
    return Number.isFinite(n) && n > 0 ? Math.round(n * 1000) / 1000 : null;
  };

  // Entende "2 kg de arroz", "2kg arroz", "arroz 2 kg", "leite 3" e "3 leites".
  function interpretar(texto) {
    const limpo = texto.trim().replace(/\s+/g, " ");
    const num = "(\\d+(?:[.,]\\d+)?)";
    const uni = "([a-zA-Zçá]+)?";
    let m = limpo.match(new RegExp(`^${num}\\s*${uni}\\s+(?:de\\s+|do\\s+|da\\s+)?(.+)$`, "i"));
    let qtd = null, unidade = null, nome = limpo;
    if (m) {
      const u = m[2] && SINONIMOS[normalizar(m[2])];
      qtd = lerNumero(m[1]);
      if (m[2] && !u) nome = `${m[2]} ${m[3]}`; // "3 leites": a palavra é o nome, não unidade
      else nome = m[3];
      unidade = u || null;
    } else if ((m = limpo.match(new RegExp(`^(.+?)\\s+${num}\\s*${uni}$`, "i")))) {
      const u = m[3] && SINONIMOS[normalizar(m[3])];
      if (!m[3] || u) {
        nome = m[1];
        qtd = lerNumero(m[2]);
        unidade = u || null;
      }
    }
    return { nome: capitalizar(nome.trim()), qtd: qtd || 1, unidade };
  }

  // Seção do mercado pela palavra mais específica do nome (expressões de 3 e 2 palavras primeiro).
  const indice = (() => {
    const mapa = new Map();
    for (const c of CATS) for (const p of c.palavras.split(/\s+/).filter(Boolean)) mapa.set(p, c.id);
    return mapa;
  })();
  function adivinharCategoria(nome) {
    const palavras = normalizar(nome).split(" ");
    for (const tam of [3, 2, 1]) {
      for (let i = 0; i + tam <= palavras.length; i++) {
        const chave = palavras.slice(i, i + tam).join("-");
        if (indice.has(chave)) return indice.get(chave);
        if (tam === 1 && chave.endsWith("s") && indice.has(chave.slice(0, -1))) return indice.get(chave.slice(0, -1));
      }
    }
    return "outros";
  }


  // ---------- Conferência dos dados ----------
  // Tudo o que vem do armazenamento ou de um arquivo importado passa por aqui: campos com tipo errado
  // são corrigidos ou descartados, e textos são cortados num tamanho máximo.
  const texto = (v, max) => (typeof v === "string" ? v.slice(0, max) : "");
  const numeroValido = (v) => (typeof v === "number" && Number.isFinite(v) && v > 0 ? Math.round(v * 1000) / 1000 : null);
  const idValido = (v) => typeof v === "string" && /^[a-z0-9]{1,40}$/i.test(v);

  function limparItem(i, novoId) {
    if (!i || typeof i !== "object") return null;
    const nome = texto(i.nome, 120).trim();
    if (!nome) return null;
    return {
      id: idValido(i.id) ? i.id : novoId(),
      nome,
      qtd: numeroValido(typeof i.qtd === "string" ? lerNumero(i.qtd) : i.qtd) || 1,
      unidade: UNIDADES.includes(i.unidade) ? i.unidade : "un",
      preco: numeroValido(typeof i.preco === "string" ? lerNumero(i.preco) : i.preco),
      categoria: CATS.some((c) => c.id === i.categoria) ? i.categoria : adivinharCategoria(nome),
      noCarrinho: i.noCarrinho === true,
      marcado: numeroValido(i.marcado),
      criado: numeroValido(i.criado) || Date.now(),
    };
  }

  function limparHistorico(h) {
    const saida = {};
    if (!h || typeof h !== "object") return saida;
    for (const [chave, v] of Object.entries(h).slice(0, 2000)) {
      if (!v || typeof v !== "object" || !texto(v.nome, 120).trim()) continue;
      saida[normalizar(v.nome)] = {
        nome: texto(v.nome, 120).trim(),
        categoria: CATS.some((c) => c.id === v.categoria) ? v.categoria : adivinharCategoria(v.nome),
        unidade: UNIDADES.includes(v.unidade) ? v.unidade : "un",
        preco: numeroValido(v.preco),
        vezes: Math.max(0, Math.floor(numeroValido(v.vezes) || 0)),
        ultima: numeroValido(v.ultima),
      };
    }
    return saida;
  }

  function limparDados(d, novoId) {
    const base = d && typeof d === "object" ? d : {};
    return {
      versao: 1,
      itens: (Array.isArray(base.itens) ? base.itens : []).slice(0, 1000).map((i) => limparItem(i, novoId)).filter(Boolean),
      historico: limparHistorico(base.historico),
      compras: (Array.isArray(base.compras) ? base.compras : []).slice(-50)
        .filter((c) => c && numeroValido(c.data))
        .map((c) => ({ data: c.data, itens: Math.floor(numeroValido(c.itens) || 0), total: typeof c.total === "number" && c.total >= 0 ? c.total : 0 })),
    };
  }

  const api = { UNIDADES, normalizar, capitalizar, lerNumero, interpretar, adivinharCategoria, limparItem, limparDados };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else raiz.CarrinhoTexto = api;
})(typeof window !== "undefined" ? window : globalThis);
