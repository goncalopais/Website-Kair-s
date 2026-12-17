<?php
// Dados do único administrador (não há tabela: são constantes).
// A palavra-passe nunca fica em texto: guarda-se só o hash, gerado no terminal com
//   php -r "echo password_hash('kairos2026', PASSWORD_DEFAULT);"
// Dados de teste: admin@kairos.pt / kairos2026

const ADMIN_EMAIL = 'admin@kairos.pt';
const ADMIN_PASSE = '$2y$10$29Fy6bw7OTWj3g/SI83FLuDuqAwQNVxBM5wR2Fl7M138h1ArmqALG';
