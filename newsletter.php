<?php
// Recebe o email da newsletter (enviado pelo js/newsletter.js com fetch)
// e guarda-o na tabela "subscritores". Responde em JSON.

header('Content-Type: application/json; charset=utf-8');

$email = trim($_POST['email'] ?? '');

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'erros' => ['Indique um email válido.']]);
    exit;
}

try {
    require __DIR__ . '/bd/ligacao.php';

    // INSERT OR IGNORE: se o email já existir (UNIQUE), não dá erro nem repete
    $consulta = $bd->prepare('INSERT OR IGNORE INTO subscritores (email) VALUES (:email)');
    $consulta->execute(['email' => strtolower($email)]);

    echo json_encode(['ok' => true, 'mensagem' => 'Subscrição feita. Obrigado!']);
} catch (Throwable $erro) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'erros' => ['Não foi possível subscrever. Tente mais tarde.']]);
}
