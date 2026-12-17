// PROPOSTA (relogio.html) — validação com JavaScript e envio com fetch para proposta.php,
// que guarda a proposta na base de dados.

const formProposta = document.getElementById("form-proposta");
const campoValor = document.getElementById("valor");
const ajudaValor = document.getElementById("ajuda-valor");
const mensagemProposta = document.getElementById("mensagem-proposta");
const botaoEnviar = document.getElementById("enviar-proposta");

// Regra que o HTML não consegue verificar sozinho: o valor depende do preço do relógio
function validarValor() {
  const minimo = Math.ceil(relogio.preco * 0.7);
  const valor = Number(campoValor.value);

  if (campoValor.value !== "" && (valor < minimo || valor > relogio.preco)) {
    campoValor.setCustomValidity(`A proposta tem de estar entre ${minimo} € e ${relogio.preco} €.`);
  } else {
    campoValor.setCustomValidity("");   // sem erro próprio: valem as regras do HTML (required, min)
  }

  ajudaValor.textContent = campoValor.validationMessage || "Indique um valor em euros.";
}

function mostrarMensagem(texto, tipo) {
  mensagemProposta.textContent = texto;
  mensagemProposta.className = `mensagem mensagem--${tipo}`;
  mensagemProposta.hidden = false;
}

campoValor.addEventListener("input", validarValor);

formProposta.addEventListener("submit", async (evento) => {
  evento.preventDefault();   // não sai da página: o envio é feito pelo fetch
  validarValor();

  if (!formProposta.checkValidity()) {
    formProposta.reportValidity();   // o browser assinala o primeiro campo com erro
    mostrarMensagem("Corrija os campos assinalados a vermelho.", "erro");
    return;
  }

  botaoEnviar.disabled = true;
  botaoEnviar.textContent = "A enviar…";

  try {
    const resposta = await fetch("proposta.php", {
      method: "POST",
      body: new FormData(formProposta),
    });
    const dados = await resposta.json();

    if (dados.ok) {
      mostrarMensagem(dados.mensagem, "sucesso");
      formProposta.reset();
    } else {
      mostrarMensagem(dados.erros.join(" "), "erro");
    }
  } catch (erro) {
    // Sem servidor PHP (ex.: no GitHub Pages) o pedido falha
    mostrarMensagem("Proposta registada nesta demonstração. Para ficar guardada na base de dados, abra o site com o servidor PHP (ver README).", "sucesso");
    formProposta.reset();
  } finally {
    botaoEnviar.disabled = false;
    botaoEnviar.textContent = "Enviar proposta";
  }
});
