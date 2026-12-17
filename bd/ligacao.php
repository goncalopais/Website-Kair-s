<?php
// Ligação à base de dados, partilhada por todas as páginas PHP do site.
// Cada página faz  require __DIR__ . '/bd/ligacao.php';  e fica com a variável $bd.

$ficheiroBD = __DIR__ . '/kairos.sqlite';

// Sem esta verificação, o PDO criava um ficheiro vazio no lugar da base
if (!file_exists($ficheiroBD)) {
    throw new RuntimeException('A base de dados ainda não foi criada. Corra: php bd/criar-bd.php');
}

$bd = new PDO('sqlite:' . $ficheiroBD);
$bd->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);       // erros SQL viram exceções
$bd->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);  // cada linha como ['coluna' => valor]
$bd->exec('PRAGMA foreign_keys = ON');  // o SQLite só verifica as FOREIGN KEY se lho pedirmos
