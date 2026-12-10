// Tudo que dá para editar sem mexer no resto do site.
//
// preco: valor em reais (estimado). Mudou o preço, o item troca de faixa sozinho.
// foto:  cole aqui o endereço de uma imagem. Vazio = mostra o desenho.

const PRESENTES = [
  {
    nome: "Tapete para máquina de café",
    piada: "Para o cantinho do café parar de parecer cena de crime.",
    preco: 60,
    foto: "",
    desenho: "tapete",
    link: "https://www.mercadolivre.com.br/icoffee-tapete-para-maquina-de-cafe-organizar-cantinho-belez-preto/p/MLB70360805",
  },
  {
    nome: "Tapete barista duplo para compactar",
    piada: "Protege a bancada da força descomunal do barista.",
    preco: 70,
    foto: "",
    desenho: "tapeteDuplo",
    link: "https://www.mercadolivre.com.br/icoffee-tapete-barista-duplo-compactador-expresso-para-cafeteiras/p/MLB70117676?pdp_filters=seller_id%3A3678652801",
  },
  {
    nome: "Kit Pilsner Urquell 500 ml + taça",
    piada: "Porque nem só de café vive o homem.",
    preco: 90,
    foto: "",
    desenho: "cerveja",
    link: "https://www.mercadolivre.com.br/kit-cerveja-pilsner-urquell-500ml--taca-oficial/up/MLBU6091945438",
  },
  {
    nome: "Tamper compactador inox",
    piada: "Um carimbo muito sério para pó de café.",
    preco: 110,
    foto: "",
    desenho: "tamper",
    aviso: "Escolha 53,5 mm (54 no máximo)",
    link: "https://www.mercadolivre.com.br/icoffee-tamper-compactador-pcafe-expresso-profissional-inox/up/MLBU3843722708",
  },
  {
    nome: "Porta-filtro naked",
    piada: "O santo graal: ver o café escorrer e chorar de emoção.",
    preco: 180,
    foto: "",
    desenho: "portafiltro",
    aviso: "Escolha 54 mm. NUNCA 58!",
    link: "https://www.mercadolivre.com.br/icoffee-porta-filtro-naked-cafe-espresso-5458mm-preto/up/MLBU3843665726",
  },
];

// As três faixas. precoAte = preço máximo de um item para cair nela.
const FAIXAS = [
  { notas: [0, 4],  precoAte: 80,       titulo: "Conhecido do corredor", emoji: "🥉" },
  { notas: [5, 8],  precoAte: 150,      titulo: "Amigo de verdade",      emoji: "🥈" },
  { notas: [9, 10], precoAte: Infinity, titulo: "Alma gêmea",            emoji: "🥇" },
];

// Botão "Outros": sorteia um destes. Apague os que não quiser.
const ml = (busca) => ({ loja: "Mercado Livre", link: "https://lista.mercadolivre.com.br/" + busca });
const amazon = (busca) => ({ loja: "Amazon", link: "https://www.amazon.com.br/s?k=" + busca });

const NERDICES = [
  { nome: "Sabre de luz",                         emoji: "⚔️", ...ml("sabre-de-luz-star-wars") },
  { nome: "LEGO Star Wars",                       emoji: "🧱", ...amazon("lego+star+wars") },
  { nome: "Luminária Pokébola",                   emoji: "🔴", ...ml("luminaria-pokebola") },
  { nome: "Kit de dados de RPG de metal",         emoji: "🐉", ...amazon("dados+rpg+metal") },
  { nome: "Mousepad gigante da Terra-média",      emoji: "🗺️", ...ml("mousepad-gigante-terra-media") },
  { nome: "Mini fliperama retrô",                 emoji: "🕹️", ...ml("mini-fliperama-retro-portatil") },
  { nome: "O Guia do Mochileiro das Galáxias",    emoji: "🚀", ...amazon("guia+do+mochileiro+das+galaxias") },
  { nome: "Meias do Super Mario",                 emoji: "🧦", ...amazon("meias+super+mario") },
  { nome: "Pato de borracha para debugar código", emoji: "🦆", ...ml("pato-de-borracha") },
  { nome: "Caneca mágica geek",                   emoji: "☕", ...ml("caneca-magica-geek") },
];
