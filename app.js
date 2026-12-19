// Carrinho da ZinidTech: lista de compras inteligente, tudo no aparelho, sem conta e sem internet.
// Entende "2 kg de arroz", separa por seção do mercado, soma os preços e lembra o que você costuma comprar.
(function () {
  "use strict";
  const CHAVE = "zt-carrinho";
  const $ = (id) => document.getElementById(id);
  const CATS = window.CATEGORIAS;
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
  const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  const numero = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 3 });

  // ---------- Dados ----------
  let dados = null; // carregado logo abaixo das funções de texto, que a migração usa
  const guardar = () => ZT.salvar(CHAVE, dados);

  // A versão antiga (Lista de Compras) guardava [{ id, value }] na chave "list". Traz esses itens uma vez.
  function migrarListaAntiga() {
    const antiga = ZT.carregar("list", null);
    if (!Array.isArray(antiga) || !antiga.length) return;
    for (const a of antiga) {
      if (a && typeof a.value === "string" && a.value.trim()) dados.itens.push(novoItem(interpretar(a.value)));
    }
    ZT.salvar(CHAVE, dados);
  }

  // ---------- Texto ----------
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

  // ---------- Itens ----------
  const subtotal = (i) => (i.preco == null ? null : ["g", "ml"].includes(i.unidade) ? i.preco : i.preco * i.qtd);
  const textoQtd = (i) => `${numero.format(i.qtd)} ${i.unidade}`;

  function novoItem({ nome, qtd, unidade }) {
    const h = dados.historico[normalizar(nome)];
    return {
      id: ZT.novoId(),
      nome: h && normalizar(h.nome) === normalizar(nome) ? h.nome : nome,
      qtd: qtd || 1,
      unidade: unidade || (h && h.unidade) || "un",
      preco: h && h.preco != null ? h.preco : null,
      categoria: (h && h.categoria) || adivinharCategoria(nome),
      noCarrinho: false,
      criado: Date.now(),
    };
  }

  dados = ZT.carregar(CHAVE, null);
  if (!dados || !Array.isArray(dados.itens)) {
    dados = { versao: 1, itens: [], historico: {}, compras: [] };
    migrarListaAntiga();
  }
  dados.historico = dados.historico || {};
  dados.compras = dados.compras || [];

  function lembrar(item, comprou) {
    const chave = normalizar(item.nome);
    const h = dados.historico[chave] || { vezes: 0 };
    Object.assign(h, { nome: item.nome, categoria: item.categoria, unidade: item.unidade });
    if (item.preco != null) h.preco = item.preco;
    if (comprou) {
      h.vezes = (h.vezes || 0) + 1;
      h.ultima = Date.now();
    }
    dados.historico[chave] = h;
  }

  function adicionar(entrada) {
    const pedido = typeof entrada === "string" ? interpretar(entrada) : entrada;
    if (!pedido.nome) return;
    const igual = dados.itens.find((i) => !i.noCarrinho && normalizar(i.nome) === normalizar(pedido.nome) && (!pedido.unidade || pedido.unidade === i.unidade));
    if (igual) {
      igual.qtd = Math.round((igual.qtd + (pedido.qtd || 1)) * 1000) / 1000;
      ZT.aviso(`${igual.nome}: agora ${textoQtd(igual)}.`);
    } else {
      const item = novoItem(pedido);
      dados.itens.push(item);
      lembrar(item, false);
    }
    guardar();
    desenhar();
  }

  // ---------- Desenho ----------
  $("compartilhar").innerHTML = ZT.icone("exportar");
  $("abrir-menu").innerHTML = ZT.icone("opcoes");
  $("limpar-lista").innerHTML = ZT.icone("lixeira") + "Limpar a lista";
  $("exportar").innerHTML = ZT.icone("exportar") + "Exportar cópia";
  $("importar").innerHTML = ZT.icone("importar") + "Importar cópia";
  $("botao-adicionar").innerHTML = ZT.icone("mais");
  $("fechar-folha").innerHTML = ZT.icone("fechar");
  $("apagar").innerHTML = ZT.icone("lixeira");
  $("f-unidade").innerHTML = UNIDADES.map((u) => `<option value="${u}">${u}</option>`).join("");
  $("f-categoria").innerHTML = CATS.map((c) => `<option value="${c.id}">${c.nome}</option>`).join("");

  function linha(i) {
    const li = document.createElement("li");
    const st = subtotal(i);
    const detalhe = [textoQtd(i), i.preco != null && !["g", "ml"].includes(i.unidade) && i.qtd !== 1 ? `${moeda.format(i.preco)} cada` : ""].filter(Boolean).join(" · ");
    li.innerHTML = `<div class="zt-cartao item${i.noCarrinho ? " no-carrinho" : ""}" data-id="${i.id}" role="button" tabindex="0">
      <input type="checkbox" class="zt-check" ${i.noCarrinho ? "checked" : ""} aria-label="${i.noCarrinho ? "Tirar do carrinho" : "Pôr no carrinho"}: ${ZT.escapar(i.nome)}">
      <div class="info"><strong>${ZT.escapar(i.nome)}</strong><span>${ZT.escapar(detalhe)}</span></div>
      ${st != null ? `<span class="preco">${moeda.format(st)}</span>` : ""}</div>`;
    return li;
  }

  function secao(titulo, itens, extra) {
    const sec = document.createElement("section");
    sec.innerHTML = `<h3 class="zt-rotulo">${titulo}${extra || ""}</h3><ul class="zt-lista"></ul>`;
    sec.querySelector("ul").replaceChildren(...itens.map(linha));
    return sec;
  }

  function desenharSugestoes() {
    const termo = $("novo-item").value.trim() ? normalizar(interpretar($("novo-item").value).nome) : "";
    const naLista = new Set(dados.itens.filter((i) => !i.noCarrinho).map((i) => normalizar(i.nome)));
    let lista = Object.entries(dados.historico).filter(([k]) => !naLista.has(k));
    let titulo = "";
    if (termo.length >= 2) {
      lista = lista.filter(([k]) => k.includes(termo) && k !== termo).sort((a, b) => (b[1].vezes || 0) - (a[1].vezes || 0) || a[1].nome.localeCompare(b[1].nome)).slice(0, 6);
    } else if (!termo) {
      lista = lista.filter(([, h]) => h.vezes > 0).sort((a, b) => b[1].vezes - a[1].vezes || (b[1].ultima || 0) - (a[1].ultima || 0)).slice(0, 8);
      titulo = lista.length ? '<span class="zt-apoio">Comprar de novo:</span>' : "";
    } else lista = [];
    $("sugestoes").innerHTML = titulo + lista.map(([k, h]) => `<button type="button" class="zt-etiqueta sugestao" data-chave="${ZT.escapar(k)}">${ZT.icone("mais")}${ZT.escapar(h.nome)}</button>`).join("");
    $("sugestoes").hidden = !lista.length;
  }

  function desenhar() {
    const pendentes = dados.itens.filter((i) => !i.noCarrinho);
    const noCarrinho = dados.itens.filter((i) => i.noCarrinho);
    const secoes = [];
    for (const c of CATS) {
      const daSecao = pendentes.filter((i) => i.categoria === c.id).sort((a, b) => a.criado - b.criado);
      if (daSecao.length) secoes.push(secao(c.nome, daSecao));
    }
    if (noCarrinho.length) secoes.push(secao("No carrinho", noCarrinho.sort((a, b) => (b.marcado || 0) - (a.marcado || 0)), ` (${noCarrinho.length})`));
    $("grupos").replaceChildren(...secoes);

    const total = dados.itens.reduce((s, i) => s + (subtotal(i) || 0), 0);
    const totalCarrinho = noCarrinho.reduce((s, i) => s + (subtotal(i) || 0), 0);
    const semPreco = dados.itens.filter((i) => i.preco == null).length;
    const n = dados.itens.length;
    $("resumo").hidden = n === 0;
    $("resumo-itens").textContent = `${n} ${n === 1 ? "item" : "itens"}`;
    $("resumo-total").textContent = total ? `Total estimado ${moeda.format(total)}` : "Sem preços ainda";
    $("resumo-carrinho").textContent = `${noCarrinho.length} no carrinho${semPreco && total ? ` · ${semPreco} sem preço` : ""}`;
    $("resumo-total-carrinho").textContent = totalCarrinho ? moeda.format(totalCarrinho) : "";
    $("progresso").style.width = n ? `${Math.round((noCarrinho.length / n) * 100)}%` : "0";

    $("vazio").hidden = n > 0;
    const ultima = dados.compras[dados.compras.length - 1];
    $("ultima-compra").hidden = !ultima;
    if (ultima) $("ultima-compra").textContent = `Última compra: ${ZT.dataCurta(ultima.data)}, ${ultima.itens} ${ultima.itens === 1 ? "item" : "itens"}${ultima.total ? `, ${moeda.format(ultima.total)}` : ""}.`;

    $("rodape").hidden = noCarrinho.length === 0;
    $("concluir").textContent = `Concluir compra · ${noCarrinho.length} ${noCarrinho.length === 1 ? "item" : "itens"}${totalCarrinho ? ` · ${moeda.format(totalCarrinho)}` : ""}`;
    desenharSugestoes();
  }

  // ---------- Ações da lista ----------
  $("adicionar").addEventListener("submit", (e) => {
    e.preventDefault();
    const texto = $("novo-item").value.trim();
    if (!texto) return;
    adicionar(texto);
    $("novo-item").value = "";
    desenharSugestoes();
    $("novo-item").focus();
  });
  $("novo-item").addEventListener("input", desenharSugestoes);
  $("sugestoes").addEventListener("click", (e) => {
    const b = e.target.closest(".sugestao");
    if (!b) return;
    const h = dados.historico[b.dataset.chave];
    if (!h) return;
    // Se o texto digitado já tinha quantidade ("2 kg arr"), ela vale para a sugestão escolhida.
    const digitado = /\d/.test($("novo-item").value) ? interpretar($("novo-item").value) : { qtd: 1, unidade: null };
    adicionar({ nome: h.nome, qtd: digitado.qtd, unidade: digitado.unidade || h.unidade });
    $("novo-item").value = "";
    desenharSugestoes();
  });

  $("grupos").addEventListener("click", (e) => {
    const el = e.target.closest(".item");
    if (!el) return;
    const item = dados.itens.find((i) => i.id === el.dataset.id);
    if (!item) return;
    if (e.target.classList.contains("zt-check")) {
      item.noCarrinho = !item.noCarrinho;
      item.marcado = item.noCarrinho ? Date.now() : null;
      guardar();
      desenhar();
    } else abrirFolha(item.id);
  });
  document.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".item[role=button]")) { e.preventDefault(); e.target.click(); }
  });

  $("concluir").addEventListener("click", () => {
    const comprados = dados.itens.filter((i) => i.noCarrinho);
    if (!comprados.length) return;
    const antes = JSON.stringify(dados);
    const total = comprados.reduce((s, i) => s + (subtotal(i) || 0), 0);
    comprados.forEach((i) => lembrar(i, true));
    dados.compras.push({ data: Date.now(), itens: comprados.length, total: Math.round(total * 100) / 100 });
    dados.compras = dados.compras.slice(-50);
    dados.itens = dados.itens.filter((i) => !i.noCarrinho);
    guardar();
    desenhar();
    ZT.aviso(`Compra concluída: ${comprados.length} ${comprados.length === 1 ? "item" : "itens"}.`, "Desfazer", () => {
      dados = JSON.parse(antes);
      guardar();
      desenhar();
    });
  });

  // ---------- Folha de editar ----------
  let editando = null;
  function atualizarSubtotal() {
    const qtd = lerNumero($("f-qtd").value) || 1;
    const preco = lerNumero($("f-preco").value);
    const unidade = $("f-unidade").value;
    $("f-preco").previousElementSibling.textContent = ["g", "ml"].includes(unidade) ? "Preço total (opcional)" : `Preço por ${unidade === "un" ? "unidade" : unidade} (opcional)`;
    $("f-subtotal").textContent = preco != null && !["g", "ml"].includes(unidade) && qtd !== 1 ? `Subtotal: ${moeda.format(preco * qtd)}` : "";
  }
  ["f-qtd", "f-preco", "f-unidade"].forEach((id) => $(id).addEventListener("input", atualizarSubtotal));

  function abrirFolha(id) {
    const item = dados.itens.find((i) => i.id === id);
    if (!item) return;
    editando = id;
    $("f-nome").value = item.nome;
    $("f-qtd").value = numero.format(item.qtd);
    $("f-unidade").value = item.unidade;
    $("f-preco").value = item.preco != null ? item.preco.toFixed(2).replace(".", ",") : "";
    $("f-categoria").value = item.categoria;
    $("erro-nome").hidden = true;
    atualizarSubtotal();
    $("folha").hidden = false;
    $("principal").setAttribute("aria-hidden", "true");
    history.pushState({ folha: true }, "");
  }
  function fecharFolha() {
    $("folha").hidden = true;
    $("principal").removeAttribute("aria-hidden");
    editando = null;
  }
  $("fechar-folha").addEventListener("click", () => history.back());
  window.addEventListener("popstate", () => { if (!$("folha").hidden) fecharFolha(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("folha").hidden) history.back(); });

  $("formulario").addEventListener("submit", (e) => {
    e.preventDefault();
    const item = dados.itens.find((i) => i.id === editando);
    if (!item) return;
    const nome = $("f-nome").value.trim();
    $("erro-nome").hidden = !!nome;
    if (!nome) { $("f-nome").focus(); return; }
    Object.assign(item, {
      nome: capitalizar(nome),
      qtd: lerNumero($("f-qtd").value) || 1,
      unidade: $("f-unidade").value,
      preco: lerNumero($("f-preco").value),
      categoria: $("f-categoria").value,
    });
    lembrar(item, false);
    guardar();
    desenhar();
    history.back();
  });

  $("apagar").addEventListener("click", () => {
    const pos = dados.itens.findIndex((i) => i.id === editando);
    if (pos < 0) return;
    const [removido] = dados.itens.splice(pos, 1);
    guardar();
    desenhar();
    history.back();
    ZT.aviso(`${removido.nome} saiu da lista.`, "Desfazer", () => {
      dados.itens.splice(pos, 0, removido);
      guardar();
      desenhar();
    });
  });

  // ---------- Menu ----------
  function menu(aberto) {
    $("menu").hidden = !aberto;
    $("abrir-menu").setAttribute("aria-expanded", String(aberto));
  }
  $("abrir-menu").addEventListener("click", (e) => { e.stopPropagation(); menu($("menu").hidden); });
  document.addEventListener("click", () => menu(false));

  $("limpar-lista").addEventListener("click", () => {
    if (!dados.itens.length) { ZT.aviso("A lista já está vazia."); return; }
    const antes = dados.itens.slice();
    dados.itens = [];
    guardar();
    desenhar();
    ZT.aviso("Lista limpa.", "Desfazer", () => { dados.itens = antes; guardar(); desenhar(); });
  });

  // Copia a lista como texto, pronta para colar no WhatsApp.
  $("compartilhar").addEventListener("click", async () => {
    const pendentes = dados.itens.filter((i) => !i.noCarrinho);
    if (!pendentes.length) { ZT.aviso("Não há itens para comprar."); return; }
    const partes = ["Lista de compras"];
    for (const c of CATS) {
      const daSecao = pendentes.filter((i) => i.categoria === c.id);
      if (!daSecao.length) continue;
      partes.push("", c.nome);
      for (const i of daSecao) partes.push(`- ${i.nome} (${textoQtd(i)})`);
    }
    try {
      await navigator.clipboard.writeText(partes.join("\n"));
      ZT.aviso("Lista copiada. Cole onde quiser enviar.");
    } catch (e) {
      ZT.aviso("Não consegui copiar a lista.");
    }
  });

  $("exportar").addEventListener("click", () => ZT.exportar(`carrinho-zinidtech-${new Date().toISOString().slice(0, 10)}.json`, dados));
  $("importar").addEventListener("click", async () => {
    const lido = await ZT.importar();
    if (!lido) return;
    let n = 0;
    for (const i of Array.isArray(lido.itens) ? lido.itens : []) {
      if (!i || typeof i.nome !== "string" || dados.itens.some((x) => x.id === i.id)) continue;
      dados.itens.push({
        id: typeof i.id === "string" ? i.id : ZT.novoId(), nome: i.nome.slice(0, 120), qtd: lerNumero(i.qtd) || 1,
        unidade: UNIDADES.includes(i.unidade) ? i.unidade : "un", preco: lerNumero(i.preco),
        categoria: CATS.some((c) => c.id === i.categoria) ? i.categoria : adivinharCategoria(i.nome),
        noCarrinho: !!i.noCarrinho, criado: Number(i.criado) || Date.now(),
      });
      n++;
    }
    if (lido.historico && typeof lido.historico === "object") {
      for (const [k, h] of Object.entries(lido.historico)) if (h && typeof h.nome === "string" && !dados.historico[k]) dados.historico[k] = h;
    }
    guardar();
    desenhar();
    ZT.aviso(`${n} ${n === 1 ? "item importado" : "itens importados"}.`);
  });

  window.addEventListener("storage", (e) => {
    if (e.key === CHAVE && $("folha").hidden) { dados = ZT.carregar(CHAVE, dados); desenhar(); }
  });

  // Para os testes: expõe a leitura do texto.
  window.__carrinho = { interpretar, adivinharCategoria };
  desenhar();
})();
