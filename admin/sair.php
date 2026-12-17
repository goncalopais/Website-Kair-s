<?php
// Termina a sessão. Só aceita POST (botão "Terminar sessão").

require __DIR__ . '/inc/sessao.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $_SESSION = [];
    session_destroy();
}

header('Location: entrar.php?saiu=1');
exit;
