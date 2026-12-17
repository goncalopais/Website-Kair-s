<?php
// Recebe a proposta do formulário de relogio.html (enviada pelo js/proposta.js com fetch),
// valida os dados no servidor e guarda-a na tabela "propostas".
// Responde em JSON: { "ok": true, "mensagem": "..." }  ou  { "ok": false, "erros": [...] }

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'erros' => ['Use o formulário da página do relógio.']]);
    exit;
}

// Dados do formulário (trim tira os espaços do início e do fim)
$codigo    = trim($_POST['id'] ?? '');
$nome      = trim($_POST['nome'] ?? '');
$email     = trim($_POST['email'] ?? '');
$telefone  = trim($_POST['telefone'] ?? '');
$valor     = filter_var($_POST['valor'] ?? '', FILTER_VALIDATE_INT);
$pagamento = $_POST['pagamento'] ?? '';
$contacto  = $_POST['contacto'] ?? '';
$mensagem  = trim($_POST['mensagem'] ?? '');
$termos    = isset($_POST['termos']);

try {
    require __DIR__ . '/bd/ligacao.php';

    // O relógio tem de existir (e o preço serve para validar o valor)
    $consulta = $bd->prepare('SELECT id, preco FROM relogios WHERE codigo = :codigo');
    $consulta->execute(['codigo' => $codigo]);
    $relogio = $consulta->fetch();

    $erros = [];
    if ($relogio === false)                                   $erros[] = 'Relógio não encontrado.';
    if (mb_strlen($nome) < 3)                                 $erros[] = 'Escreva o nome (pelo menos 3 letras).';
    if (!filter_var($email, FILTER_VALIDATE_EMAIL))           $erros[] = 'Indique um email válido.';
    if ($telefone !== '' && !preg_match('/^9\d{8}$/', $telefone)) $erros[] = 'O telemóvel tem 9 algarismos e começa por 9.';
    if (!in_array($pagamento, ['transferencia', 'retoma', 'showroom'], true)) $erros[] = 'Escolha a forma de pagamento.';
    if (!in_array($contacto, ['email', 'telefone', 'whatsapp'], true))        $erros[] = 'Escolha como prefere ser contactado.';
    if (!$termos)                                             $erros[] = 'É preciso aceitar o uso dos dados.';
    if ($relogio !== false && ($valor === false || $valor < $relogio['preco'] * 0.7 || $valor > $relogio['preco'])) {
        $erros[] = 'O valor tem de estar entre 70% e 100% do preço pedido.';
    }

    if ($erros) {
        http_response_code(422);
        echo json_encode(['ok' => false, 'erros' => $erros]);
        exit;
    }

    // Consulta preparada: os valores nunca entram diretamente no SQL
    $consulta = $bd->prepare('INSERT INTO propostas (relogio_id, nome, email, telefone, valor, pagamento, contacto, mensagem)
                              VALUES (:relogio_id, :nome, :email, :telefone, :valor, :pagamento, :contacto, :mensagem)');
    $consulta->execute([
        'relogio_id' => $relogio['id'],
        'nome'       => $nome,
        'email'      => $email,
        'telefone'   => $telefone === '' ? null : $telefone,
        'valor'      => $valor,
        'pagamento'  => $pagamento,
        'contacto'   => $contacto,
        'mensagem'   => $mensagem === '' ? null : $mensagem,
    ]);

    echo json_encode(['ok' => true, 'mensagem' => 'Proposta n.º ' . $bd->lastInsertId() . ' guardada. Respondemos em 24 horas.']);
} catch (Throwable $erro) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'erros' => ['Não foi possível guardar a proposta. Tente mais tarde.']]);
}
