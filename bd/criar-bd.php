<?php
// Cria (ou recria) a base de dados bd/kairos.sqlite a partir dos ficheiros SQL.
//   no terminal, na pasta do site:  php bd/criar-bd.php
// ATENÇÃO: apaga as tabelas e volta a pôr só os dados iniciais.

$ficheiroBD = __DIR__ . '/kairos.sqlite';

try {
    $bd = new PDO('sqlite:' . $ficheiroBD);
    $bd->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $bd->exec('PRAGMA foreign_keys = ON');

    // exec() aceita vários comandos SQL separados por ponto e vírgula
    $bd->exec(file_get_contents(__DIR__ . '/esquema.sql'));
    $bd->exec(file_get_contents(__DIR__ . '/dados.sql'));

    $marcas    = $bd->query('SELECT COUNT(*) FROM marcas')->fetchColumn();
    $relogios  = $bd->query('SELECT COUNT(*) FROM relogios')->fetchColumn();
    $propostas = $bd->query('SELECT COUNT(*) FROM propostas')->fetchColumn();

    $mensagem = "Base de dados criada: $marcas marcas, $relogios relógios e $propostas propostas.";
} catch (PDOException $erro) {
    http_response_code(500);
    $mensagem = 'Erro ao criar a base de dados: ' . $erro->getMessage();
}

if (PHP_SAPI === 'cli') {
    echo $mensagem . PHP_EOL;
} else {
    echo '<!DOCTYPE html><meta charset="utf-8"><title>Criar base de dados</title>';
    echo '<p>' . htmlspecialchars($mensagem) . '</p>';
}
