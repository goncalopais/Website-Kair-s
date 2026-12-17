// NEWSLETTER (página inicial) — envia o email com fetch para newsletter.php,
// que o guarda na base de dados, e mostra a confirmação sem mudar de página.

const formNewsletter = document.getElementById("form-newsletter");
const mensagemNewsletter = document.getElementById("mensagem-newsletter");

function mostrarMensagemNewsletter(texto, tipo) {
  mensagemNewsletter.textContent = texto;
  mensagemNewsletter.className = `mensagem mensagem--${tipo}`;
  mensagemNewsletter.hidden = false;
}

formNewsletter.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  if (!formNewsletter.checkValidity()) {
    formNewsletter.reportValidity();
    mostrarMensagemNewsletter("Indique um email válido, por exemplo maria@exemplo.pt.", "erro");
    return;
  }

  try {
    const resposta = await fetch("newsletter.php", {
      method: "POST",
      body: new FormData(formNewsletter),
    });
    const dados = await resposta.json();
    mostrarMensagemNewsletter(dados.ok ? dados.mensagem : dados.erros.join(" "), dados.ok ? "sucesso" : "erro");
    if (dados.ok) formNewsletter.reset();
  } catch (erro) {
    // Sem servidor PHP (ex.: no GitHub Pages) o pedido falha
    mostrarMensagemNewsletter("Subscrição registada nesta demonstração (sem servidor PHP não fica guardada).", "sucesso");
    formNewsletter.reset();
  }
});
