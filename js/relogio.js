// PÁGINA DO RELÓGIO — uma só página HTML serve os 15 relógios:
// lê o id do link (relogio.html?id=rolex-submariner-date), procura o relógio no array e preenche a página.

const id = new URLSearchParams(window.location.search).get("id");
// Procura o relógio com esse id; se não houver (id errado), fica o primeiro
let relogio = relogios[0];
for (const r of relogios) {
  if (r.id === id) {
    relogio = r;
  }
}

const nome = `${relogio.marca} ${relogio.modelo}`;

// Textos
document.title = `${nome} | Kairós`;
document.getElementById("trilho-nome").textContent = nome;
document.getElementById("marca").textContent = relogio.marca;
document.getElementById("modelo").textContent = relogio.modelo;
document.getElementById("descricao").textContent = relogio.descricao;

// Imagens (os mesmos dois tamanhos do catálogo)
const imagem = document.getElementById("imagem");
imagem.src = `img/relogios/${relogio.id}-800.webp`;
imagem.srcset = `img/relogios/${relogio.id}-400.webp 400w, img/relogios/${relogio.id}-800.webp 800w`;
imagem.alt = `Fotografia do relógio ${nome}`;
document.getElementById("imagem-lateral").src = `img/relogios/${relogio.id}-400.webp`;
document.getElementById("legenda").textContent =
  `${nome}, referência ${relogio.referencia}, de ${relogio.ano}.`;

// Ficha técnica
document.getElementById("ficha-referencia").textContent = relogio.referencia;
document.getElementById("ficha-ano").textContent = relogio.ano;
document.getElementById("ficha-estado").textContent = relogio.estado;
document.getElementById("ficha-caixa").textContent = relogio.caixaPapeis ? "Sim" : "Não";
document.getElementById("ficha-material").textContent = relogio.material;
document.getElementById("ficha-diametro").textContent = `${relogio.diametro} mm`;
document.getElementById("ficha-movimento").textContent = `${relogio.movimento} · calibre ${relogio.calibre}`;
document.getElementById("ficha-reserva").textContent = `${relogio.reserva} horas`;
document.getElementById("ficha-estanque").textContent = `${relogio.estanque} m`;

// Botão de favorito (o js/favoritos.js trata do clique)
document.getElementById("favorito").setAttribute("data-id", relogio.id);
atualizarBotoesFavorito();

// Formulário de proposta
document.getElementById("campo-relogio").value = relogio.id;
document.getElementById("valor").placeholder = `Preço pedido: ${relogio.preco} €`;
document.getElementById("valor").max = relogio.preco;

// Relógios semelhantes: primeiro os da mesma marca, depois os de preço mais próximo; ficam 4
function distancia(r) {
  const outraMarca = r.marca === relogio.marca ? 0 : 1000000;   // mesma marca fica sempre à frente
  return outraMarca + Math.abs(r.preco - relogio.preco);
}

const semelhantes = [];
for (const r of relogios) {
  if (r.id !== relogio.id) {
    semelhantes.push(r);
  }
}
semelhantes.sort((a, b) => distancia(a) - distancia(b));
semelhantes.length = 4;   // fica só com os 4 primeiros

const listaSemelhantes = document.getElementById("lista-semelhantes");

function mostrarSemelhantes() {
  listaSemelhantes.innerHTML = "";
  for (const r of semelhantes) {
    listaSemelhantes.append(criarCartao(r));
  }
}

// Preço na moeda escolhida (volta a correr quando se muda de moeda e quando a API responde)
const campoMoeda = document.getElementById("moeda");
campoMoeda.value = moeda;

function mostrarPreco() {
  document.getElementById("preco").textContent = formatarPreco(relogio.preco);
  document.getElementById("nota-cambio").textContent = textoCambio();
  mostrarSemelhantes();   // os cartões também mostram o preço
}

campoMoeda.addEventListener("change", () => {
  guardarMoeda(campoMoeda.value);
  mostrarPreco();
});

async function iniciar() {
  mostrarPreco();
  await carregarTaxas();
  mostrarPreco();
}

iniciar();
