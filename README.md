# Kairós — Alta Relojoaria

Plataforma de compra e venda de relógios de alta relojoaria em segunda mão e de colecionador. Cada relógio é autenticado por relojoeiros antes de ser publicado, com ficha técnica completa e garantia de 24 meses. O nome vem do grego *kairós*, "o momento certo".

**Grupo:** 2024132104 — Gonçalo Pais · 2024142399 — Henrique Lopes

**Site publicado:** https://goncalopais.github.io/Website-Kair-s/

Projeto de **Desenvolvimento para a Web** · Licenciatura em Ciência de Dados para a Gestão · 2026/2027.
Feito em HTML, CSS e JavaScript, sem frameworks (não usa Tailwind), com PHP e SQLite para a base de dados.

![Logótipo Kairós](img/logotipo.png)

## Páginas

| Página | Ficheiro | Conteúdo |
|---|---|---|
| Início | [`index.html`](index.html) | Destaque, marcas, novidades, autenticação em números, vender e newsletter |
| Catálogo | [`catalogo.html`](catalogo.html) | Pesquisa, filtros, ordenação, favoritos e conversor de moeda |
| Relógio | [`relogio.html`](relogio.html?id=rolex-submariner-date) | Ficha técnica, favorito, conversor de moeda, proposta de compra e relógios semelhantes |
| Admin | [`admin/`](admin/) | Área reservada (PHP): ver as propostas e aceitá-las ou recusá-las |

## Interatividade

- **Menu no telemóvel** (`js/menu.js`): o botão "☰ Menu" abre e fecha a navegação.
- **Catálogo** (`js/catalogo.js`): os cartões são criados a partir do array de `js/relogios.js`; pesquisa, filtro por marca e preço, ordenação e "Só os meus favoritos".
- **Favoritos** (`js/favoritos.js`): o coração guarda o relógio no `localStorage`; o número aparece no cabeçalho.
- **Conversor de moeda** (`js/moeda.js`): preços em euros, dólares ou francos suíços, com os câmbios do dia da API [Frankfurter](https://www.frankfurter.app/) (Banco Central Europeu).
- **Página do relógio** (`js/relogio.js`): lê o `id` do endereço e mostra os dados desse relógio.
- **Proposta de compra** (`js/proposta.js` + `proposta.php`): validação em JavaScript (o valor tem de estar entre 70% e 100% do preço) e envio com `fetch`; o PHP volta a validar e guarda a proposta na base de dados.
- **Newsletter** (`js/newsletter.js` + `newsletter.php`): confirmação sem mudar de página; o email fica guardado na base de dados.

## Capturas

| Telemóvel | Computador |
|---|---|
| <img src="capturas/inicio-mobile.png" alt="Página inicial no telemóvel" width="220"> | <img src="capturas/inicio-desktop.png" alt="Página inicial no computador" width="520"> |
| <img src="capturas/catalogo-mobile.png" alt="Catálogo no telemóvel" width="220"> | <img src="capturas/catalogo-desktop.png" alt="Catálogo no computador" width="520"> |
| <img src="capturas/relogio-mobile.png" alt="Página do relógio no telemóvel" width="220"> | <img src="capturas/relogio-desktop.png" alt="Página do relógio no computador" width="520"> |

As capturas de cada interação, antes e depois, estão em [`capturas/entrega3/`](capturas/entrega3/).

## Base de dados

SQLite, com quatro tabelas: `marcas`, `relogios`, `propostas` e `subscritores` (esquema em [`docs/esquema-bd.png`](docs/esquema-bd.png), ficheiro editável [`docs/esquema-bd.drawio`](docs/esquema-bd.drawio)).

![Esquema da base de dados](docs/esquema-bd.png)

O GitHub Pages só serve ficheiros estáticos: lá o site funciona todo, mas as propostas e a newsletter não ficam guardadas. Para usar a base de dados, correr o site no computador com o servidor do PHP:

```
php bd/criar-bd.php          # cria bd/kairos.sqlite com os dados iniciais
php -S localhost:8000        # na pasta do site; depois abrir http://localhost:8000
```

Área de administração: http://localhost:8000/admin/ · dados de teste `admin@kairos.pt` / `kairos2026`.

## Estrutura de pastas

```
├── index.html, catalogo.html, relogio.html
├── proposta.php, newsletter.php   Recebem os formulários e escrevem na base de dados
├── admin/                         Área reservada (entrar, propostas, sair)
├── bd/                            esquema.sql, dados.sql, criar-bd.php, ligacao.php, kairos.sqlite
├── css/estilos.css                Mobile first; pontos de quebra 640, 768 e 1024 px
├── js/                            menu, relogios (dados), catalogo, relogio, favoritos, moeda, proposta, newsletter
├── img/                           Logótipo, favicons, fotografias dos relógios (WebP 400/800 px) e ícones
├── docs/                          Esquemas do draw.io (páginas e base de dados)
└── capturas/                      Capturas de ecrã
```

## Esquemas (Entrega 1)

Feitos no draw.io com a biblioteca Mockups: [`docs/kairos-esquemas.drawio`](docs/kairos-esquemas.drawio).

| Telemóvel | Desktop |
|---|---|
| <img src="docs/inicio-mobile.png" alt="Esquema da página inicial no telemóvel" width="220"> | <img src="docs/inicio-desktop.png" alt="Esquema da página inicial no computador" width="520"> |
| <img src="docs/catalogo-mobile.png" alt="Esquema do catálogo no telemóvel" width="220"> | <img src="docs/catalogo-desktop.png" alt="Esquema do catálogo no computador" width="520"> |

## Imagens

As fotografias dos relógios são imagens de produto das próprias marcas (Rolex, Omega, Patek Philippe, Audemars Piguet, Cartier, IWC, Jaeger-LeCoultre, Tudor, Grand Seiko e Breitling), usadas apenas neste trabalho académico. Estão em WebP, em dois tamanhos (400 e 800 px), e o `srcset` deixa o browser escolher o mais leve.

## Referências

- [Chrono24](https://www.chrono24.pt) — filtros detalhados e ficha técnica.
- [Watchfinder & Co.](https://www.watchfinder.co.uk) — fluxo de venda e destaque dado à autenticação.
- [The 1916 Company](https://www.the1916company.com) — apresentação premium do catálogo.
- [Hodinkee](https://www.hodinkee.com) — tipografia e tom editorial do segmento de luxo.
