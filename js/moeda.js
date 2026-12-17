// CONVERSOR DE MOEDA — os câmbios do dia vêm da API Frankfurter (dados do Banco Central Europeu).
// A moeda escolhida fica no localStorage, para se manter de uma página para a outra.

const API_CAMBIOS = "https://api.frankfurter.app/latest?from=EUR&to=USD,CHF";

// Valores aproximados, usados enquanto a API não responde (ou se falhar)
let taxas = { EUR: 1, USD: 1.08, CHF: 0.94 };
let dataCambio = null;
let moeda = lerMoeda();

function lerMoeda() {
  return localStorage.getItem("kairos-moeda") || "EUR";
}

function guardarMoeda(novaMoeda) {
  moeda = novaMoeda;
  localStorage.setItem("kairos-moeda", novaMoeda);
}

// Pede os câmbios à API. Resposta: { "date": "2026-12-17", "rates": { "USD": 1.05, "CHF": 0.93 } }
async function carregarTaxas() {
  try {
    const resposta = await fetch(API_CAMBIOS);
    if (!resposta.ok) {
      throw new Error(`A API respondeu com o código ${resposta.status}`);
    }
    const dados = await resposta.json();
    taxas = { EUR: 1, ...dados.rates };
    dataCambio = dados.date;
  } catch (erro) {
    dataCambio = null;   // fica com os valores aproximados
  }
}

// Texto da nota por baixo do seletor
function textoCambio() {
  if (moeda === "EUR") return "Preços em euros.";
  if (dataCambio) return `Câmbio do Banco Central Europeu de ${dataCambio}. O pagamento é feito em euros.`;
  return "Câmbio aproximado (sem ligação à API). O pagamento é feito em euros.";
}
