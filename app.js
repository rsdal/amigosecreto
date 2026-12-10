const $ = (id) => document.getElementById(id);
const semAnimacao = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sorteia = (lista) => lista[Math.floor(Math.random() * lista.length)];

const REACOES = [
  ["💀", "Zero?! Chamando um advogado."],
  ["😭", "1. Isso doeu fisicamente."],
  ["😢", "2. O café do Rafael esfriou."],
  ["😞", "3. Ele vai fingir que não viu."],
  ["😕", "4. Já tivemos dias melhores."],
  ["😐", "5. Morno, igual café de repartição."],
  ["🙂", "6. Passou de ano raspando."],
  ["😊", "7. Estamos construindo algo."],
  ["😄", "8. Quase lá!"],
  ["🥰", "9. Faltou UM. Só um."],
  ["😍", "10! Resposta correta."],
];

// Desenhos usados enquanto um item não tem foto.
const svg = (conteudo) =>
  `<svg viewBox="0 0 120 100" role="img" aria-hidden="true">${conteudo}</svg>`;

const DESENHOS = {
  tapete: svg(`
    <path d="M18 62h84l12 24H6z" fill="#2b2b2b"/>
    <path d="M24 68h72M20 74h80M16 80h88" stroke="#555" stroke-width="2"/>
    <rect x="38" y="20" width="44" height="46" rx="6" fill="#b9bec4"/>
    <rect x="46" y="28" width="28" height="8" rx="4" fill="#555"/>
    <rect x="52" y="44" width="16" height="6" fill="#555"/>
    <rect x="53" y="54" width="14" height="12" rx="2" fill="#fff"/>`),
  tapeteDuplo: svg(`
    <rect x="8" y="46" width="104" height="40" rx="10" fill="#2b2b2b"/>
    <circle cx="36" cy="66" r="14" fill="#444" stroke="#666" stroke-width="3"/>
    <circle cx="84" cy="66" r="14" fill="#444" stroke="#666" stroke-width="3"/>
    <rect x="28" y="40" width="16" height="22" rx="3" fill="#b9bec4"/>
    <ellipse cx="36" cy="30" rx="10" ry="12" fill="#8a5a36"/>`),
  tamper: svg(`
    <ellipse cx="60" cy="24" rx="18" ry="16" fill="#8a5a36"/>
    <rect x="52" y="34" width="16" height="30" fill="#a06b42"/>
    <rect x="34" y="62" width="52" height="22" rx="4" fill="#c9ced4"/>
    <rect x="34" y="76" width="52" height="8" rx="3" fill="#8f959c"/>
    <path d="M42 66v8" stroke="#fff" stroke-width="3"/>`),
  portafiltro: svg(`
    <rect x="62" y="28" width="52" height="14" rx="7" fill="#222"/>
    <path d="M10 24h58v22a14 14 0 0 1-14 14H24a14 14 0 0 1-14-14z" fill="#c9ced4"/>
    <rect x="8" y="22" width="62" height="8" rx="3" fill="#8f959c"/>
    <path class="gota" d="M34 62q-5 12 0 22q5-10 0-22M46 62q-4 9 0 17q4-8 0-17" fill="#8a5a36"/>`),
  cerveja: svg(`
    <path d="M20 40h14v-22h10v22l8 10v38H12V50z" fill="#2f6b3a"/>
    <rect x="12" y="58" width="40" height="18" fill="#f4e7c3"/>
    <rect x="32" y="12" width="14" height="8" rx="2" fill="#d4a93c"/>
    <path d="M68 34h36l-4 50a6 6 0 0 1-6 5H78a6 6 0 0 1-6-5z" fill="#f2a900"/>
    <path d="M66 36q0-14 12-9q6-12 16-3q14-4 12 12z" fill="#fff"/>`),
  maquina: svg(`
    <rect x="26" y="8" width="68" height="84" rx="8" fill="#c9ced4"/>
    <rect x="36" y="18" width="48" height="12" rx="6" fill="#555"/>
    <rect x="48" y="40" width="24" height="10" fill="#555"/>
    <rect x="50" y="62" width="20" height="18" rx="3" fill="#fff"/>
    <rect x="30" y="82" width="60" height="6" fill="#555"/>`),
};

// Se a imagem não carregar, entra o desenho no lugar.
function comPlanoB(img) {
  const trocar = () => {
    const caixa = document.createElement("div");
    caixa.className = "desenho";
    caixa.innerHTML = DESENHOS[img.dataset.desenho];
    img.replaceWith(caixa);
  };
  if (img.complete && img.naturalWidth === 0) trocar();
  else img.addEventListener("error", trocar, { once: true });
}

function confete(quantidade = 80, simbolos = ["🎉", "❤️", "☕", "🎁", "✨"]) {
  if (semAnimacao) return;
  for (let i = 0; i < quantidade; i++) {
    const p = document.createElement("span");
    p.className = "confete";
    p.setAttribute("aria-hidden", "true");
    p.textContent = sorteia(simbolos);
    p.style.left = Math.random() * 100 + "vw";
    p.style.fontSize = 14 + Math.random() * 20 + "px";
    p.style.animationDuration = 2 + Math.random() * 2 + "s";
    p.style.animationDelay = Math.random() * 0.8 + "s";
    p.addEventListener("animationend", () => p.remove());
    document.body.appendChild(p);
  }
}

// ---------- Fundo ----------
for (let i = 0; i < 18; i++) {
  const s = document.createElement("span");
  s.textContent = sorteia(["☕", "🫘", "🎁", "🍺", "🎄"]);
  s.style.left = Math.random() * 100 + "%";
  s.style.animationDuration = 14 + Math.random() * 18 + "s";
  s.style.animationDelay = -Math.random() * 30 + "s";
  $("fundo").appendChild(s);
}

// ---------- Tela 1 ----------
function reagir(nota) {
  const [cara, frase] = REACOES[nota];
  $("carinha").textContent = cara;
  $("legenda").textContent = frase;
  $("carinha").classList.remove("pulo");
  void $("carinha").offsetWidth; // reinicia a animação
  $("carinha").classList.add("pulo");
}

for (let nota = 0; nota <= 10; nota++) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "nota";
  b.textContent = nota;
  b.style.animationDelay = nota * 50 + "ms";
  b.addEventListener("pointerenter", () => reagir(nota));
  b.addEventListener("focus", () => reagir(nota));
  b.addEventListener("click", () => responder(nota));
  $("notas").appendChild(b);
}

let notaEscolhida = 10;
let fugas = 0;

function responder(nota) {
  reagir(nota);
  notaEscolhida = nota;
  if (nota === 10) {
    confete();
    mostrarPresentes(10);
    return;
  }
  fugas = 0;
  $("manter").style.transform = "";
  $("certeza-texto").textContent = `Você marcou ${nota}. O Rafael está olhando.`;
  $("certeza").showModal();
}

// O botão "Tenho certeza" sempre pula para o outro lado.
const DESCULPAS = [
  "Opa, escorregou! 🙃",
  "Pensa bem...",
  "Quase! Só que não.",
  "Esse botão também gosta do Rafael.",
  "Desiste, o 10 está logo ali. 👆",
];
function fugir() {
  // Só para os lados, sem sair da janelinha em telas estreitas.
  const x = (fugas % 2 === 0 ? -1 : 1) * Math.min(95, innerWidth * 0.22);
  $("manter").style.transform = `translateX(${x}px) rotate(${x / 8}deg)`;
  $("certeza-texto").textContent = DESCULPAS[fugas % DESCULPAS.length];
  fugas++;
}
$("manter").addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") fugir(); });
$("manter").addEventListener("click", (e) => {
  // Mouse e toque nunca acertam. e.detail === 0 é teclado: passa,
  // para quem não usa mouse não ficar preso.
  if (e.detail !== 0) return fugir();
  $("certeza").close();
  mostrarPresentes(notaEscolhida);
});

$("virar-dez").addEventListener("click", () => {
  $("certeza").close();
  reagir(10);
  confete();
  mostrarPresentes(10);
});

// ---------- Tela 2 ----------
const reais = (v) => "R$ " + Math.round(v);

function cartao(item) {
  const el = document.createElement("article");
  el.className = "cartao";
  el.innerHTML = `
    <div class="figura">${item.foto
      ? `<img src="${item.foto}" alt="" data-desenho="${item.desenho}">`
      : `<div class="desenho">${DESENHOS[item.desenho]}</div>`}</div>
    <h3>${item.nome}</h3>
    <p>${item.piada}</p>
    ${item.aviso ? `<p class="aviso">📏 ${item.aviso}</p>` : ""}
    <p class="preco">~${reais(item.preco)}*</p>
    <a class="botao" href="${item.link}" target="_blank" rel="noopener">Ver no Mercado Livre</a>`;
  el.querySelectorAll("img").forEach(comPlanoB);
  return el;
}

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visivel");
      observador.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

function montarFaixas(nota) {
  const ordenados = [...PRESENTES].sort((a, b) => a.preco - b.preco);
  $("faixas").innerHTML = "";
  let precoDe = 0;

  FAIXAS.forEach((faixa) => {
    const itens = ordenados.filter((i) => i.preco > precoDe && i.preco <= faixa.precoAte);
    precoDe = faixa.precoAte;
    const sua = nota >= faixa.notas[0] && nota <= faixa.notas[1];
    const media = itens.reduce((soma, i) => soma + i.preco, 0) / (itens.length || 1);

    const bloco = document.createElement("section");
    bloco.className = "faixa" + (sua ? " sua" : "");
    bloco.innerHTML = `
      <h2>${faixa.emoji} Nota ${faixa.notas[0]}–${faixa.notas[1]}: ${faixa.titulo}</h2>
      <p class="media">${itens.length ? `média ~${reais(media)}*` : "nada nesta faixa"}</p>
      ${sua ? `<p class="aqui">👇 você está aqui</p>` : ""}
      <div class="grade"></div>`;
    itens.forEach((i) => bloco.querySelector(".grade").appendChild(cartao(i)));
    $("faixas").appendChild(bloco);
    observador.observe(bloco);
  });
}

function mostrarPresentes(nota) {
  $("sua-nota").textContent = `Sua nota: ${nota}/10`;
  $("titulo-resultado").textContent =
    nota === 10 ? "Eu sabia que você me amava! 🥹"
    : nota >= 9 ? "Quase perfeito. Eu aceito."
    : nota >= 5 ? "Ok... dá pra trabalhar com isso."
    : "Nossa. Mas presente ainda é presente.";
  $("subtitulo-resultado").textContent = "Suas possibilidades, da mais barata à mais cara:";
  $("sorteado").textContent = "";
  montarFaixas(nota);
  $("tela-pergunta").hidden = true;
  $("tela-presentes").hidden = false;
  scrollTo(0, 0);
  $("titulo-resultado").focus({ preventScroll: true });
}

$("voltar").addEventListener("click", () => {
  $("tela-presentes").hidden = true;
  $("tela-pergunta").hidden = false;
  scrollTo(0, 0);
});

// ---------- Outros ----------
let ultima;
$("sortear").addEventListener("click", () => {
  const coisa = sorteia(NERDICES.filter((n) => n !== ultima));
  ultima = coisa;
  // Abre na hora do clique, senão o navegador bloqueia a janela.
  window.open(coisa.link, "_blank", "noopener");

  $("sorteado").innerHTML =
    `Saiu: ${coisa.emoji} <a href="${coisa.link}" target="_blank" rel="noopener">${coisa.nome}</a> (${coisa.loja})`;
  const dado = document.querySelector(".dado");
  dado.classList.remove("girando");
  void dado.offsetWidth;
  dado.classList.add("girando");
  confete(25, [coisa.emoji]);
});

document.querySelectorAll("img[data-desenho]").forEach(comPlanoB);
