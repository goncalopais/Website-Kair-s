<?php
// Sessão própria do admin: o cookie chama-se "kairos_admin" e o JavaScript não o consegue ler.

session_name('kairos_admin');
session_set_cookie_params([
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();
