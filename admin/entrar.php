<?php
// Página de entrada do admin: email + palavra-passe, verificados com password_verify().

require __DIR__ . '/config.php';
require __DIR__ . '/inc/sessao.php';

// Já entrou? Vai para o painel
if (!empty($_SESSION['admin'])) {
    header('Location: index.php');
    exit;
}

$email = '';
$erro  = '';
$aviso = isset($_GET['saiu']) ? 'Sessão terminada.' : '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['email'] ?? '');
    $passe = $_POST['palavra_passe'] ?? '';   // a palavra-passe não leva trim

    if ($email === '' || $passe === '') {
        $erro = 'Preencha o email e a palavra-passe.';
    } elseif (strtolower($email) !== ADMIN_EMAIL || !password_verify($passe, ADMIN_PASSE)) {
        // A mesma mensagem nos dois casos: não revela se o email existe
        $erro = 'Email ou palavra-passe incorretos.';
    } else {
        session_regenerate_id(true);   // novo id de sessão ao mudar de privilégio
        $_SESSION['admin'] = true;
        header('Location: index.php');
        exit;
    }
}
?>
<!DOCTYPE html>
<html lang="pt-PT">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Entrada na área de gestão da Kairós.">
  <title>Entrar | Kairós Admin</title>
  <link rel="icon" href="../img/favicon-32.png" type="image/png">
  <link rel="stylesheet" href="../css/estilos.css">
</head>
<body>
  <a href="#conteudo" class="saltar">Saltar para o conteúdo</a>

  <header class="cabecalho">
    <div class="contentor cabecalho__interior">
      <a href="../index.html" class="logo">
        <span>
          <span class="logo__nome">KAIRÓS</span>
          <span class="logo__assinatura">ADMINISTRAÇÃO</span>
        </span>
      </a>
    </div>
  </header>

  <main id="conteudo" class="contentor admin-entrar">
    <h1>Entrar</h1>
    <p class="texto-suave">Área reservada à equipa da Kairós.</p>

    <?php if ($aviso !== ''): ?>
      <p class="mensagem mensagem--sucesso" role="status"><?= htmlspecialchars($aviso) ?></p>
    <?php endif; ?>

    <?php if ($erro !== ''): ?>
      <p class="mensagem mensagem--erro" role="alert"><?= htmlspecialchars($erro) ?></p>
    <?php endif; ?>

    <form class="formulario" action="entrar.php" method="post">
      <fieldset class="grupo">
        <legend class="grupo__titulo">Dados de acesso</legend>
        <div class="campo">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" value="<?= htmlspecialchars($email) ?>" autocomplete="username" required>
        </div>
        <div class="campo">
          <label for="palavra_passe">Palavra-passe</label>
          <input type="password" id="palavra_passe" name="palavra_passe" autocomplete="current-password" required>
        </div>
      </fieldset>
      <div class="formulario__acoes">
        <button type="submit" class="botao botao--escuro">Entrar</button>
      </div>
    </form>
  </main>
</body>
</html>
