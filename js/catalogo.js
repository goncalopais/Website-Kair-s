// CATÁLOGO — desenha os cartões a partir do array "relogios" e volta a desenhá-los
// sempre que um filtro muda. Fluxo: campo muda → mostrarRelogios() → filtrarRelogios() → criarCartao().

// Elementos da página
const listaRelogios = document.getElementById("lista-relogios");
const contagem = document.getElementById("contagem");
const campoPesquisa = document.getElementById("pesquisa");
const campoMarca = document.getElementById("marca");
const campoPreco = document.getElementById("preco-maximo");
const campoOrdem = document.getElementById("ordem");
const campoFavoritos = document.getElementById("so-favoritos");
const campoMoeda = document.getElementById("moeda");
const notaCambio = document.getElementById("nota-cambio");

// Opções do campo "Marca": tiradas do array, sem repetir (assim uma marca nova aparece sozinha)
const marcas = [];
for (const relogio of relogios) {
  if (!marcas.includes(relogio.marca)) {
    marcas.push(relogio.marca);
  }
}
marcas.sort();

for (const marca of marcas) {
  const opcao = document.createElement("option");
  opcao.value = marca;
  opcao.textContent = marca;
  campoMarca.append(opcao);
}

// Valores vindos do link (ex.: catalogo.html?marca=Rolex ou catalogo.html?favoritos=1)
const parametros = new URLSearchParams(window.location.search);
if (parametros.get("marca")) {
  campoMarca.value = parametros.get("marca");
}
campoFavoritos.checked = parametros.get("favoritos") === "1";
campoMoeda.value = moeda;

// Filtra e ordena os relógios
function filtrarRelogios() {
  const texto = campoPesquisa.value.trim().toLowerCase();
  const marca = campoMarca.value;
  const precoMaximo = Number(campoPreco.value);

  // Fica só com os relógios que passam em todos os filtros
  const resultado = [];
  for (const relogio of relogios) {
    const nome = `${relogio.marca} ${relogio.modelo} ${relogio.referencia}`.toLowerCase();
    let passa = true;
    if (texto && !nome.includes(texto)) passa = false;
    if (marca && relogio.marca !== marca) passa = false;
    if (precoMaximo && relogio.preco > precoMaximo) passa = false;
    if (campoFavoritos.checked && !eFavorito(relogio.id)) passa = false;
    if (passa) {
      resultado.push(relogio);
    }
  }

  // Ordenar: sort compara dois relógios de cada vez
  if (campoOrdem.value === "preco-asc") {
    resultado.sort((a, b) => a.preco - b.preco);
  } else if (campoOrdem.value === "preco-desc") {
    resultado.sort((a, b) => b.preco - a.preco);
  } else if (campoOrdem.value === "ano") {
    resultado.sort((a, b) => b.ano - a.ano);
  }

  return resultado;
}

// Mostra os cartões na página
function mostrarRelogios() {
  const resultado = filtrarRelogios();
  listaRelogios.innerHTML = "";

  for (const relogio of resultado) {
    listaRelogios.append(criarCartao(relogio));
  }

  if (resultado.length === 0) {
    const dica = campoFavoritos.checked
      ? "Ainda não guardou relógios com esse filtro. Toque no coração de um relógio para o guardar."
      : "Nenhum relógio corresponde à pesquisa. Experimente outra marca ou um preço mais alto.";
    listaRelogios.innerHTML = `
      <li class="sem-resultados">
        <h3>Sem resultados</h3>
        <p class="texto-suave">${dica}</p>
      </li>
    `;
  }

  notaCambio.textContent = textoCambio();

  contagem.textContent = `${resultado.length} de ${relogios.length} relógios`;
}

// Atualiza a lista quando um campo muda
campoPesquisa.addEventListener("input", mostrarRelogios);
campoMarca.addEventListener("change", mostrarRelogios);
campoPreco.addEventListener("change", mostrarRelogios);
campoOrdem.addEventListener("change", mostrarRelogios);
campoFavoritos.addEventListener("change", mostrarRelogios);

// Mudar de moeda: guarda a escolha e volta a mostrar os preços
campoMoeda.addEventListener("change", () => {
  guardarMoeda(campoMoeda.value);
  mostrarRelogios();
});

// Ao tirar um favorito com o filtro "Só favoritos" ligado, o cartão desaparece da lista
listaRelogios.addEventListener("click", () => {
  if (campoFavoritos.checked) {
    mostrarRelogios();
  }
});

// O formulário não é enviado
document.getElementById("form-filtros").addEventListener("submit", (evento) => {
  evento.preventDefault();
});

// Primeira vez: mostra logo com os câmbios aproximados e volta a mostrar quando a API responder
async function iniciar() {
  mostrarRelogios();
  await carregarTaxas();
  mostrarRelogios();
}

iniciar();
