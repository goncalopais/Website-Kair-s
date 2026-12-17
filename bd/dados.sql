-- Kairós · Dados iniciais
-- Os mesmos relógios do array de js/relogios.js.

-- Marcas
INSERT INTO marcas (id, nome, pais) VALUES
  (1, 'Audemars Piguet', 'Suíça'),
  (2, 'Breitling', 'Suíça'),
  (3, 'Cartier', 'França'),
  (4, 'Grand Seiko', 'Japão'),
  (5, 'IWC', 'Suíça'),
  (6, 'Jaeger-LeCoultre', 'Suíça'),
  (7, 'Omega', 'Suíça'),
  (8, 'Patek Philippe', 'Suíça'),
  (9, 'Rolex', 'Suíça'),
  (10, 'Tudor', 'Suíça');

-- Relógios
INSERT INTO relogios (id, codigo, marca_id, modelo, referencia, ano, preco, estado, material, caixa_papeis, diametro, movimento, calibre, reserva, estanque, bracelete, novidade, descricao) VALUES
  (1, 'rolex-submariner-date', 9, 'Submariner Date', '126610LN', 2021, 13900, 'Excelente', 'Aço', 1, 41, 'Automático', '3235', 70, 300, 'Oyster em aço', 1, 'O mergulhador de referência, numa versão recente com o calibre 3235. Usado com cuidado, sem riscos profundos na luneta Cerachrom. Revisto pelos nossos relojoeiros e entregue com caixa, cartão de garantia e manuais.'),
  (2, 'omega-speedmaster-moonwatch', 7, 'Speedmaster Moonwatch', '310.30.42.50.01.002', 2022, 6450, 'Muito bom', 'Aço', 1, 42, 'Manual', '3861', 50, 50, 'Aço com fecho de báscula', 1, 'O cronógrafo que foi à Lua, com o calibre Master Chronometer 3861 e vidro Hesalite. Pequenas marcas de uso na bracelete, mostrador e ponteiros impecáveis.'),
  (3, 'patek-philippe-calatrava', 8, 'Calatrava', '5196G', 2017, 24800, 'Excelente', 'Ouro branco', 1, 37, 'Manual', '215 PS', 44, 30, 'Pele de crocodilo', 1, 'A elegância clássica da Calatrava, em ouro branco, com pequenos segundos às 6 horas. Um relógio de cerimónia que se usa todos os dias.'),
  (4, 'audemars-piguet-royal-oak', 1, 'Royal Oak', '15500ST', 2020, 41500, 'Muito bom', 'Aço', 1, 41, 'Automático', '4302', 70, 50, 'Integrada em aço', 1, 'O ícone desenhado por Gérald Genta, com mostrador azul “Grande Tapisserie”. Polimentos originais preservados.'),
  (5, 'cartier-tank-louis-cartier', 3, 'Tank Louis Cartier', 'WGTA0011', 2019, 9200, 'Excelente', 'Ouro amarelo', 0, 33, 'Manual', '1917 MC', 38, 30, 'Pele de aligátor', 0, 'A forma retangular mais famosa da relojoaria, em ouro amarelo de 18 quilates. Sem caixa original, com certificado Kairós.'),
  (6, 'iwc-portugieser-chronograph', 5, 'Portugieser Chronograph', 'IW371605', 2021, 7350, 'Muito bom', 'Aço', 1, 41, 'Automático', '69355', 46, 30, 'Pele de vitela', 0, 'O cronógrafo que homenageia os navegadores portugueses, com mostrador azul e numerais árabes aplicados.'),
  (7, 'jaeger-lecoultre-reverso-classic', 6, 'Reverso Classic', 'Q3858520', 2018, 6800, 'Bom', 'Aço', 0, 27, 'Manual', '822/2', 42, 30, 'Pele de vitela', 0, 'Caixa reversível criada para o polo nos anos 30. Sinais de uso visíveis na caixa, refletidos no preço.'),
  (8, 'tudor-black-bay-58', 10, 'Black Bay 58', 'M79030N', 2023, 3650, 'Novo', 'Aço', 1, 39, 'Automático', 'MT5402', 70, 200, 'Rebites em aço', 1, 'Proporções vintage num mergulhador moderno de 39 mm. Ainda com os autocolantes de proteção.'),
  (9, 'rolex-datejust-36', 9, 'Datejust 36', '126234', 2019, 9800, 'Muito bom', 'Aço', 1, 36, 'Automático', '3235', 70, 100, 'Jubilee em aço', 0, 'O clássico de todos os dias, com luneta canelada em ouro branco e mostrador azul sol.'),
  (10, 'grand-seiko-snowflake', 4, 'Snowflake', 'SBGA211', 2020, 5200, 'Excelente', 'Titânio', 1, 41, 'Automático', '9R65 Spring Drive', 72, 100, 'Titânio', 0, 'Mostrador texturado inspirado na neve de Shinshu e ponteiro dos segundos que desliza sem saltos, graças ao Spring Drive.'),
  (11, 'breitling-navitimer-b01-43', 2, 'Navitimer B01 43', 'AB0138211B1A1', 2022, 6900, 'Muito bom', 'Aço', 1, 43, 'Automático', 'B01', 70, 30, 'Pele de vitela', 0, 'O cronógrafo dos pilotos, com régua de cálculo circular e calibre de manufatura B01.'),
  (12, 'omega-seamaster-aqua-terra', 7, 'Seamaster Aqua Terra', '220.10.41.21.03.004', 2021, 4900, 'Excelente', 'Aço', 1, 41, 'Automático', '8900', 60, 150, 'Aço', 0, 'Mostrador “teak” horizontal e calibre Master Chronometer resistente a campos magnéticos.'),
  (13, 'patek-philippe-aquanaut', 8, 'Aquanaut', '5167A', 2016, 68500, 'Muito bom', 'Aço', 1, 40, 'Automático', '324 S C', 45, 120, 'Composto “tropical”', 0, 'O desportivo descontraído da Patek, com o padrão em relevo que lhe deu fama.'),
  (14, 'cartier-santos-de-cartier', 3, 'Santos de Cartier', 'WSSA0018', 2020, 6300, 'Muito bom', 'Aço', 1, 40, 'Automático', '1847 MC', 42, 100, 'Aço com sistema QuickSwitch', 0, 'O primeiro relógio de pulso masculino moderno, com parafusos à vista e troca rápida de bracelete.'),
  (15, 'rolex-day-date-40', 9, 'Day-Date 40', '228238', 2018, 38900, 'Excelente', 'Ouro amarelo', 1, 40, 'Automático', '3255', 70, 100, 'President em ouro', 0, 'O “President”, com dia da semana por extenso às 12 horas, todo em ouro amarelo de 18 quilates.');

-- Propostas de exemplo
INSERT INTO propostas (relogio_id, nome, email, telefone, valor, pagamento, contacto, mensagem, estado, criada_em) VALUES
  (1, 'Maria Silva', 'maria.silva@exemplo.pt', '912345678', 12800, 'transferencia', 'email', 'Posso ver o relógio no showroom?', 'pendente', '2026-12-10 18:20:00'),
  (4, 'João Costa', 'joao.costa@exemplo.pt', NULL, 39000, 'retoma', 'telefone', 'Tenho um Omega Seamaster para retoma.', 'recusada', '2026-12-11 10:05:00'),
  (8, 'Ana Rodrigues', 'ana.r@exemplo.pt', '934567890', 3500, 'showroom', 'whatsapp', NULL, 'aceite', '2026-12-12 15:42:00');

-- Subscritores da newsletter
INSERT INTO subscritores (email) VALUES
  ('maria.silva@exemplo.pt'),
  ('rui.alves@exemplo.pt');
