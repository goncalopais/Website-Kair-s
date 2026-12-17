// DADOS DOS RELÓGIOS — o "catálogo" que o JavaScript usa para desenhar as páginas.
// Cada relógio é um objeto; o "id" é também o nome das fotografias (img/relogios/<id>-400.webp e -800.webp)
// e o "codigo" da tabela relogios na base de dados (por isso o PHP encontra o mesmo relógio).
// Este ficheiro tem ainda 3 funções usadas pelo catálogo e pela página do relógio.
// Precisa de estar DEPOIS de moeda.js e favoritos.js no HTML (usa moeda, taxas e eFavorito).

const relogios = [
  {
    id: "rolex-submariner-date",
    marca: "Rolex",
    modelo: "Submariner Date",
    referencia: "126610LN",
    ano: 2021,
    preco: 13900,
    estado: "Excelente",
    material: "Aço",
    caixaPapeis: true,
    diametro: 41,
    movimento: "Automático",
    calibre: "3235",
    reserva: 70,
    estanque: 300,
    bracelete: "Oyster em aço",
    novidade: true,
    descricao: "O mergulhador de referência, numa versão recente com o calibre 3235. Usado com cuidado, sem riscos profundos na luneta Cerachrom. Revisto pelos nossos relojoeiros e entregue com caixa, cartão de garantia e manuais.",
  },
  {
    id: "omega-speedmaster-moonwatch",
    marca: "Omega",
    modelo: "Speedmaster Moonwatch",
    referencia: "310.30.42.50.01.002",
    ano: 2022,
    preco: 6450,
    estado: "Muito bom",
    material: "Aço",
    caixaPapeis: true,
    diametro: 42,
    movimento: "Manual",
    calibre: "3861",
    reserva: 50,
    estanque: 50,
    bracelete: "Aço com fecho de báscula",
    novidade: true,
    descricao: "O cronógrafo que foi à Lua, com o calibre Master Chronometer 3861 e vidro Hesalite. Pequenas marcas de uso na bracelete, mostrador e ponteiros impecáveis.",
  },
  {
    id: "patek-philippe-calatrava",
    marca: "Patek Philippe",
    modelo: "Calatrava",
    referencia: "5196G",
    ano: 2017,
    preco: 24800,
    estado: "Excelente",
    material: "Ouro branco",
    caixaPapeis: true,
    diametro: 37,
    movimento: "Manual",
    calibre: "215 PS",
    reserva: 44,
    estanque: 30,
    bracelete: "Pele de crocodilo",
    novidade: true,
    descricao: "A elegância clássica da Calatrava, em ouro branco, com pequenos segundos às 6 horas. Um relógio de cerimónia que se usa todos os dias.",
  },
  {
    id: "audemars-piguet-royal-oak",
    marca: "Audemars Piguet",
    modelo: "Royal Oak",
    referencia: "15500ST",
    ano: 2020,
    preco: 41500,
    estado: "Muito bom",
    material: "Aço",
    caixaPapeis: true,
    diametro: 41,
    movimento: "Automático",
    calibre: "4302",
    reserva: 70,
    estanque: 50,
    bracelete: "Integrada em aço",
    novidade: true,
    descricao: "O ícone desenhado por Gérald Genta, com mostrador azul “Grande Tapisserie”. Polimentos originais preservados.",
  },
  {
    id: "cartier-tank-louis-cartier",
    marca: "Cartier",
    modelo: "Tank Louis Cartier",
    referencia: "WGTA0011",
    ano: 2019,
    preco: 9200,
    estado: "Excelente",
    material: "Ouro amarelo",
    caixaPapeis: false,
    diametro: 33,
    movimento: "Manual",
    calibre: "1917 MC",
    reserva: 38,
    estanque: 30,
    bracelete: "Pele de aligátor",
    novidade: false,
    descricao: "A forma retangular mais famosa da relojoaria, em ouro amarelo de 18 quilates. Sem caixa original, com certificado Kairós.",
  },
  {
    id: "iwc-portugieser-chronograph",
    marca: "IWC",
    modelo: "Portugieser Chronograph",
    referencia: "IW371605",
    ano: 2021,
    preco: 7350,
    estado: "Muito bom",
    material: "Aço",
    caixaPapeis: true,
    diametro: 41,
    movimento: "Automático",
    calibre: "69355",
    reserva: 46,
    estanque: 30,
    bracelete: "Pele de vitela",
    novidade: false,
    descricao: "O cronógrafo que homenageia os navegadores portugueses, com mostrador azul e numerais árabes aplicados.",
  },
  {
    id: "jaeger-lecoultre-reverso-classic",
    marca: "Jaeger-LeCoultre",
    modelo: "Reverso Classic",
    referencia: "Q3858520",
    ano: 2018,
    preco: 6800,
    estado: "Bom",
    material: "Aço",
    caixaPapeis: false,
    diametro: 27,
    movimento: "Manual",
    calibre: "822/2",
    reserva: 42,
    estanque: 30,
    bracelete: "Pele de vitela",
    novidade: false,
    descricao: "Caixa reversível criada para o polo nos anos 30. Sinais de uso visíveis na caixa, refletidos no preço.",
  },
  {
    id: "tudor-black-bay-58",
    marca: "Tudor",
    modelo: "Black Bay 58",
    referencia: "M79030N",
    ano: 2023,
    preco: 3650,
    estado: "Novo",
    material: "Aço",
    caixaPapeis: true,
    diametro: 39,
    movimento: "Automático",
    calibre: "MT5402",
    reserva: 70,
    estanque: 200,
    bracelete: "Rebites em aço",
    novidade: true,
    descricao: "Proporções vintage num mergulhador moderno de 39 mm. Ainda com os autocolantes de proteção.",
  },
  {
    id: "rolex-datejust-36",
    marca: "Rolex",
    modelo: "Datejust 36",
    referencia: "126234",
    ano: 2019,
    preco: 9800,
    estado: "Muito bom",
    material: "Aço",
    caixaPapeis: true,
    diametro: 36,
    movimento: "Automático",
    calibre: "3235",
    reserva: 70,
    estanque: 100,
    bracelete: "Jubilee em aço",
    novidade: false,
    descricao: "O clássico de todos os dias, com luneta canelada em ouro branco e mostrador azul sol.",
  },
  {
    id: "grand-seiko-snowflake",
    marca: "Grand Seiko",
    modelo: "Snowflake",
    referencia: "SBGA211",
    ano: 2020,
    preco: 5200,
    estado: "Excelente",
    material: "Titânio",
    caixaPapeis: true,
    diametro: 41,
    movimento: "Automático",
    calibre: "9R65 Spring Drive",
    reserva: 72,
    estanque: 100,
    bracelete: "Titânio",
    novidade: false,
    descricao: "Mostrador texturado inspirado na neve de Shinshu e ponteiro dos segundos que desliza sem saltos, graças ao Spring Drive.",
  },
  {
    id: "breitling-navitimer-b01-43",
    marca: "Breitling",
    modelo: "Navitimer B01 43",
    referencia: "AB0138211B1A1",
    ano: 2022,
    preco: 6900,
    estado: "Muito bom",
    material: "Aço",
    caixaPapeis: true,
    diametro: 43,
    movimento: "Automático",
    calibre: "B01",
    reserva: 70,
    estanque: 30,
    bracelete: "Pele de vitela",
    novidade: false,
    descricao: "O cronógrafo dos pilotos, com régua de cálculo circular e calibre de manufatura B01.",
  },
  {
    id: "omega-seamaster-aqua-terra",
    marca: "Omega",
    modelo: "Seamaster Aqua Terra",
    referencia: "220.10.41.21.03.004",
    ano: 2021,
    preco: 4900,
    estado: "Excelente",
    material: "Aço",
    caixaPapeis: true,
    diametro: 41,
    movimento: "Automático",
    calibre: "8900",
    reserva: 60,
    estanque: 150,
    bracelete: "Aço",
    novidade: false,
    descricao: "Mostrador “teak” horizontal e calibre Master Chronometer resistente a campos magnéticos.",
  },
  {
    id: "patek-philippe-aquanaut",
    marca: "Patek Philippe",
    modelo: "Aquanaut",
    referencia: "5167A",
    ano: 2016,
    preco: 68500,
    estado: "Muito bom",
    material: "Aço",
    caixaPapeis: true,
    diametro: 40,
    movimento: "Automático",
    calibre: "324 S C",
    reserva: 45,
    estanque: 120,
    bracelete: "Composto “tropical”",
    novidade: false,
    descricao: "O desportivo descontraído da Patek, com o padrão em relevo que lhe deu fama.",
  },
  {
    id: "cartier-santos-de-cartier",
    marca: "Cartier",
    modelo: "Santos de Cartier",
    referencia: "WSSA0018",
    ano: 2020,
    preco: 6300,
    estado: "Muito bom",
    material: "Aço",
    caixaPapeis: true,
    diametro: 40,
    movimento: "Automático",
    calibre: "1847 MC",
    reserva: 42,
    estanque: 100,
    bracelete: "Aço com sistema QuickSwitch",
    novidade: false,
    descricao: "O primeiro relógio de pulso masculino moderno, com parafusos à vista e troca rápida de bracelete.",
  },
  {
    id: "rolex-day-date-40",
    marca: "Rolex",
    modelo: "Day-Date 40",
    referencia: "228238",
    ano: 2018,
    preco: 38900,
    estado: "Excelente",
    material: "Ouro amarelo",
    caixaPapeis: true,
    diametro: 40,
    movimento: "Automático",
    calibre: "3255",
    reserva: 70,
    estanque: 100,
    bracelete: "President em ouro",
    novidade: false,
    descricao: "O “President”, com dia da semana por extenso às 12 horas, todo em ouro amarelo de 18 quilates.",
  },
];

// 13900 → "13 900 €" (ou em US$ / CHF, conforme a moeda escolhida em js/moeda.js)
function formatarPreco(valorEmEuros) {
  return (valorEmEuros * taxas[moeda]).toLocaleString("pt-PT", {
    style: "currency",
    currency: moeda,
    maximumFractionDigits: 0,
  });
}

// Fotografia de um relógio em dois tamanhos: o browser escolhe pelo srcset/sizes
// (no telemóvel descarrega a de 400 px, num ecrã grande a de 800 px)
function imagemRelogio(relogio, tamanhos, atributos) {
  return `<img src="img/relogios/${relogio.id}-400.webp"
               srcset="img/relogios/${relogio.id}-400.webp 400w, img/relogios/${relogio.id}-800.webp 800w"
               sizes="${tamanhos}"
               alt="Fotografia do relógio ${relogio.marca} ${relogio.modelo}" width="800" height="800" ${atributos}>`;
}

// Cria o cartão (<li>) de um relógio, usado no catálogo e nos "semelhantes"
function criarCartao(relogio) {
  const selo = relogio.novidade ? `<span class="cartao__selo">Novidade</span>` : "";
  const extra = relogio.caixaPapeis ? "Caixa e papéis" : relogio.estado;

  const cartao = document.createElement("li");
  cartao.innerHTML = `
    <article class="cartao">
      <div class="cartao__topo">
        ${imagemRelogio(relogio, "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw", 'class="cartao__imagem" loading="lazy"')}
        ${selo}
        <button type="button" class="botao-favorito" data-id="${relogio.id}"
                aria-pressed="${eFavorito(relogio.id)}"
                aria-label="Guardar ${relogio.marca} ${relogio.modelo} nos favoritos">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.4C1.5 7.7 3.8 4.5 7.1 4.5c2 0 3.6 1.1 4.9 2.9 1.3-1.8 2.9-2.9 4.9-2.9 3.3 0 5.6 3.2 4.4 6.6-1.8 4.8-9.3 9.4-9.3 9.4z"/></svg>
        </button>
      </div>
      <div class="cartao__corpo">
        <h3>${relogio.marca} · ${relogio.modelo}</h3>
        <p>Ref. ${relogio.referencia} · ${relogio.ano} · ${extra}</p>
        <div class="cartao__rodape">
          <span class="preco">${formatarPreco(relogio.preco)}</span>
          <a href="relogio.html?id=${relogio.id}" class="cartao__link">Ver relógio →</a>
        </div>
      </div>
    </article>
  `;

  // Clique no coração deste cartão
  cartao.querySelector(".botao-favorito").addEventListener("click", () => {
    clicarFavorito(relogio.id);
  });

  return cartao;
}
