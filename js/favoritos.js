// FAVORITOS — os relógios guardados ficam no localStorage do browser,
// como uma lista de ids em texto JSON, ex.: ["rolex-submariner-date","tudor-black-bay-58"]

const CHAVE_FAVORITOS = "kairos-favoritos";

function lerFavoritos() {
  const texto = localStorage.getItem(CHAVE_FAVORITOS);
  if (texto) {
    return JSON.parse(texto);
  }
  return [];
}

function eFavorito(id) {
  return lerFavoritos().includes(id);
}

// Junta o id à lista ou tira-o
function alternarFavorito(id) {
  const lista = lerFavoritos();
  const posicao = lista.indexOf(id);

  if (posicao === -1) {
    lista.push(id);
  } else {
    lista.splice(posicao, 1);
  }

  localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(lista));
}

// Atualiza o aspeto de todos os botões de favorito da página
function atualizarBotoesFavorito() {
  for (const botao of document.querySelectorAll(".botao-favorito")) {
    const guardado = eFavorito(botao.getAttribute("data-id"));
    botao.setAttribute("aria-pressed", guardado);

    const texto = botao.querySelector(".botao-favorito__texto");
    if (texto) {
      texto.textContent = guardado ? "Guardado nos favoritos" : "Guardar nos favoritos";
    }
  }
}

// Número de favoritos no cabeçalho
function atualizarContadorFavoritos() {
  document.getElementById("contador-favoritos").textContent = lerFavoritos().length;
}

// O que acontece ao clicar num coração
function clicarFavorito(id) {
  alternarFavorito(id);
  atualizarBotoesFavorito();
  atualizarContadorFavoritos();
}

// Botões que já estão no HTML (página inicial e página do relógio).
// Os botões dos cartões criados pelo JavaScript recebem o clique no criarCartao().
for (const botao of document.querySelectorAll(".botao-favorito")) {
  botao.addEventListener("click", () => {
    clicarFavorito(botao.getAttribute("data-id"));
  });
}

atualizarBotoesFavorito();
atualizarContadorFavoritos();
