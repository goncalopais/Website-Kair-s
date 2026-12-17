<?php
// Painel do admin: lista as propostas (com o relógio e a marca) e permite aceitá-las ou recusá-las.
// Depois de cada ação faz PRG (Post/Redirect/Get): volta a esta página em GET,
// para o browser não reenviar o formulário ao atualizar.

require __DIR__ . '/inc/so-admin.php';

$erroBd    = '';
$propostas = [];
$totais    = ['pendente' => 0, 'aceite' => 0, 'recusada' => 0];

try {
    require __DIR__ . '/../bd/ligacao.php';
} catch (RuntimeException $e) {
    $erroBd = $e->getMessage();
}

// Ações: aceitar ou recusar uma proposta
if ($_SERVER['REQUEST_METHOD'] === 'POST' && $erroBd === '') {
    $id     = filter_var($_POST['id'] ?? '', FILTER_VALIDATE_INT);
    $estado = $_POST['estado'] ?? '';

    if ($id !== false && in_array($estado, ['aceite', 'recusada', 'pendente'], true)) {
        $consulta = $bd->prepare('UPDATE propostas SET estado = :estado WHERE id = :id');
        $consulta->execute(['estado' => $estado, 'id' => $id]);
        $_SESSION['flash'] = $consulta->rowCount() === 1
            ? "Proposta n.º $id marcada como $estado."
            : 'Proposta não encontrada.';
    }
    header('Location: index.php');
    exit;
}

// Mensagem deixada pela ação anterior: mostra-se uma vez e apaga-se
$flash = $_SESSION['flash'] ?? '';
unset($_SESSION['flash']);

if ($erroBd === '') {
    // JOIN: junta cada proposta ao seu relógio e à marca do relógio
    $propostas = $bd->query("SELECT p.id, p.nome, p.email, p.valor, p.estado, p.criada_em,
                                    r.codigo, r.modelo, r.preco, m.nome AS marca
                             FROM propostas p
                             JOIN relogios r ON r.id = p.relogio_id
                             JOIN marcas m   ON m.id = r.marca_id
                             ORDER BY p.criada_em DESC")->fetchAll();

    // GROUP BY: quantas propostas há em cada estado
    foreach ($bd->query('SELECT estado, COUNT(*) AS total FROM propostas GROUP BY estado') as $linha) {
        $totais[$linha['estado']] = $linha['total'];
    }
}

function euros(int $valor): string {
    return number_format($valor, 0, ',', ' ') . ' €';
}
?>
<!DOCTYPE html>
<html lang="pt-PT">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Gestão das propostas de compra da Kairós.">
  <title>Propostas | Kairós Admin</title>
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
      <form action="sair.php" method="post">
        <button type="submit" class="menu-botao">Terminar sessão</button>
      </form>
    </div>
  </header>

  <main id="conteudo" class="contentor">
    <h1>Propostas</h1>

    <?php if ($flash !== ''): ?>
      <p class="mensagem mensagem--sucesso" role="status"><?= htmlspecialchars($flash) ?></p>
    <?php endif; ?>

    <?php if ($erroBd !== ''): ?>
      <p class="mensagem mensagem--erro" role="alert"><?= htmlspecialchars($erroBd) ?></p>
    <?php endif; ?>

    <ul class="grelha-numeros">
      <li class="numero"><strong class="numero__valor"><?= $totais['pendente'] ?></strong><span class="numero__legenda">pendentes</span></li>
      <li class="numero"><strong class="numero__valor"><?= $totais['aceite'] ?></strong><span class="numero__legenda">aceites</span></li>
      <li class="numero"><strong class="numero__valor"><?= $totais['recusada'] ?></strong><span class="numero__legenda">recusadas</span></li>
    </ul>

    <div class="tabela-wrapper seccao">
      <table class="tabela">
        <thead>
          <tr>
            <th scope="col">N.º</th>
            <th scope="col">Relógio</th>
            <th scope="col">Cliente</th>
            <th scope="col">Valor</th>
            <th scope="col">Estado</th>
            <th scope="col">Ações</th>
          </tr>
        </thead>
        <tbody>
          <?php foreach ($propostas as $p): ?>
            <tr>
              <td><?= $p['id'] ?></td>
              <td>
                <a href="../relogio.html?id=<?= htmlspecialchars($p['codigo']) ?>"><?= htmlspecialchars($p['marca'] . ' ' . $p['modelo']) ?></a><br>
                <small class="texto-suave">Pedido: <?= euros($p['preco']) ?></small>
              </td>
              <td><?= htmlspecialchars($p['nome']) ?><br><small class="texto-suave"><?= htmlspecialchars($p['email']) ?></small></td>
              <td><?= euros($p['valor']) ?></td>
              <td><span class="estado estado--<?= $p['estado'] ?>"><?= $p['estado'] ?></span></td>
              <td>
                <?php if ($p['estado'] === 'pendente'): ?>
                  <form action="index.php" method="post" class="acoes-tabela">
                    <input type="hidden" name="id" value="<?= $p['id'] ?>">
                    <button type="submit" name="estado" value="aceite" class="botao botao--escuro">Aceitar</button>
                    <button type="submit" name="estado" value="recusada" class="botao">Recusar</button>
                  </form>
                <?php else: ?>
                  <form action="index.php" method="post">
                    <input type="hidden" name="id" value="<?= $p['id'] ?>">
                    <button type="submit" name="estado" value="pendente" class="botao">Voltar a pendente</button>
                  </form>
                <?php endif; ?>
              </td>
            </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    </div>
  </main>
</body>
</html>
