-- Kairós · Estrutura da base de dados (SQLite)
--
-- Quatro tabelas:
--   marcas       → as casas relojoeiras (Rolex, Omega, ...)
--   relogios     → os relógios do catálogo; cada um pertence a UMA marca (1:N)
--   propostas    → as propostas de compra feitas na página do relógio;
--                  cada uma é para UM relógio (1:N)
--   subscritores → os emails da newsletter
--
-- As FOREIGN KEY garantem que a marca e o relógio existem.

-- Apagar primeiro as tabelas que dependem das outras
DROP TABLE IF EXISTS propostas;
DROP TABLE IF EXISTS relogios;
DROP TABLE IF EXISTS marcas;
DROP TABLE IF EXISTS subscritores;

CREATE TABLE marcas (
  id    INTEGER PRIMARY KEY AUTOINCREMENT,
  nome  TEXT    NOT NULL UNIQUE,
  pais  TEXT    NOT NULL
);

CREATE TABLE relogios (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  codigo        TEXT    NOT NULL UNIQUE,   -- usado nos endereços: relogio.html?id=rolex-submariner-date
  marca_id      INTEGER NOT NULL REFERENCES marcas(id),
  modelo        TEXT    NOT NULL,
  referencia    TEXT    NOT NULL,
  ano           INTEGER NOT NULL,
  preco         INTEGER NOT NULL CHECK (preco > 0),   -- em euros
  estado        TEXT    NOT NULL CHECK (estado IN ('Novo', 'Excelente', 'Muito bom', 'Bom')),
  material      TEXT    NOT NULL,
  caixa_papeis  INTEGER NOT NULL CHECK (caixa_papeis IN (0, 1)),
  diametro      INTEGER NOT NULL,                      -- em mm
  movimento     TEXT    NOT NULL,
  calibre       TEXT    NOT NULL,
  reserva       INTEGER NOT NULL,                      -- horas
  estanque      INTEGER NOT NULL,                      -- metros
  bracelete     TEXT    NOT NULL,
  novidade      INTEGER NOT NULL DEFAULT 0 CHECK (novidade IN (0, 1)),
  descricao     TEXT    NOT NULL
);

CREATE TABLE propostas (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  relogio_id  INTEGER NOT NULL REFERENCES relogios(id),
  nome        TEXT    NOT NULL,
  email       TEXT    NOT NULL,
  telefone    TEXT,
  valor       INTEGER NOT NULL CHECK (valor > 0),
  pagamento   TEXT    NOT NULL CHECK (pagamento IN ('transferencia', 'retoma', 'showroom')),
  contacto    TEXT    NOT NULL CHECK (contacto IN ('email', 'telefone', 'whatsapp')),
  mensagem    TEXT,
  estado      TEXT    NOT NULL DEFAULT 'pendente' CHECK (estado IN ('pendente', 'aceite', 'recusada')),
  criada_em   TEXT    NOT NULL DEFAULT (datetime('now', 'localtime'))
);

CREATE TABLE subscritores (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  email      TEXT    NOT NULL UNIQUE,
  criado_em  TEXT    NOT NULL DEFAULT (datetime('now', 'localtime'))
);
