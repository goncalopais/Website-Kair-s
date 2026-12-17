<?php
// Vai no topo das páginas protegidas: sem sessão iniciada, manda para entrar.php.

require __DIR__ . '/sessao.php';

if (empty($_SESSION['admin'])) {
    header('Location: entrar.php');
    exit;
}
