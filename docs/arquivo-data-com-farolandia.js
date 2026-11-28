/* ===== DADOS CENTRALIZADOS: edite só aqui ===== */
/* Para trocar o conteúdo do site, edite SOMENTE este arquivo (e coloque as imagens em assets/img). */
const SITE={
 instagram:"https://www.instagram.com/espetodosul.oficial/",
 fotoSobre:""            /* ex.: "assets/img/sobre.jpg" */
};
/* Galeria do Instagram: até 8 itens. Ex.: {src:"assets/img/insta-1.jpg",alt:"Picanha na brasa"} */
const GALERIA=[];
const COMUM=["Quentinha","Marmita","Comida por quilo","Buffet"];
const UNIDADES=[
 {id:"sao-jose",foto:"" /* ex.: "assets/img/unidade-sao-jose.jpg" */,nome:"São José",endereco:"Rua Lagarto, 1741, Centro, Aracaju - SE",
  tel:"(79) 99899-5757",whatsapp:{confirmado:false,numero:"5579998995757"},
  servicos:COMUM,rodizio:null,
  horarios:[{rotulo:"Seg a dom e feriados",valor:"10h às 16h"}],horariosConfirmados:true},
 {id:"aruana",foto:"" /* ex.: "assets/img/unidade-aruana.jpg" */,nome:"Aruana",endereco:"Rua Maria Vasconcelos de Andrade, 1478-1650, Aruana, Aracaju - SE",
  tel:"(79) 99816-4661",telSecundario:"(79) 3027-7411",
  whatsapp:{confirmado:true,numero:"5579998164661"},
  servicos:["Quentinha","Comida por quilo","Self-service","Prato feito","Prato executivo"],rodizio:null,
  horarios:[{rotulo:"Seg a dom e feriados",valor:"10h às 16h (somente almoço)"}],horariosConfirmados:true},
 {id:"farolandia",foto:"" /* ex.: "assets/img/unidade-farolandia.jpg" */,nome:"Farolândia",endereco:"Avenida Governador Paulo Barreto de Menezes, 4040, Farolândia, Aracaju - SE",
  tel:"(79) 99942-9500",whatsapp:{confirmado:false,numero:"5579999429500"},
  servicos:[...COMUM,"Petiscos","Espetinhos","À la carte"],
  rodizio:["Almoço: R$ 80 (sex, sáb, dom e feriados)","Jantar: R$ 75 (sex e sáb)"],
  horarios:[{rotulo:"Dom, seg e ter",valor:"10h às 16h"},{rotulo:"Qua, qui, sex e sáb",valor:"10h às 23h"}],horariosConfirmados:true},
 {id:"santa-lucia",foto:"" /* ex.: "assets/img/unidade-santa-lucia.jpg" */,nome:"Santa Lúcia",endereco:"Rua Melchisedeck da Graça Fernandes, 89, Santa Lúcia/Jabotiana, Aracaju - SE",
  tel:"(79) 99861-4768",whatsapp:{confirmado:false,numero:"5579998614768"},
  servicos:COMUM,rodizio:["Almoço: R$ 80 (sex, sáb, dom e feriados)"],
  horarios:[{rotulo:"Seg a dom e feriados",valor:"10h às 16h"}],horariosConfirmados:true}
];
/* Cardápio por unidade/período. Linha de item: "nome|descrição|preço" */
const CARDAPIO=[
 {aba:"Farolândia · Noite",grupos:[
  ["Petiscos","",["Batata frita (400g)||30,00","Pasteizinhos (10 un)|Queijo, carne, frango e misto|35,00","Bolinho de charque (15 un)||50,00","Filé de frango empanado com molho especial|350g de frango|57,99","Filé com fritas (400g)||79,90","Dadinho cremoso com charque desfiado|12 dadinhos + 150g de charque desfiado|54,90","Tiras de carne com queijo coalho com melaço|300g de carne + 150g de queijo coalho|69,90","Patinha de caranguejo empanado com vinagrete|Porção de 12 un|99,90","Filé de camarão empanado|Porção de 400g|95,90"]],
  ["Caldinhos","",["Caldo de feijão||13,90","Caldo verde||17,90","Sururu||18,90","Caldo de camarão||20,90","Caldo de mariscada||22,90"]],
  ["Chapas","Servem confortavelmente 2 pessoas.",["Picanha Prime|750g de picanha grelhada na parrilla, arroz carreteiro, macaxeira cozida ou batata frita, farofa artesanal e vinagre especial|149,90","Costela no Bafo Raízes do Sul|600g de costela bovina preparada lentamente no bafo, arroz tradicional, maionese caseira, farofa artesanal, macaxeira cozida ou batata frita|109,90","Banquete do Sul|700g de carne bovina, frango na brasa, linguiça, arroz tradicional, vinagrete, farofa artesanal, macaxeira cozida ou batata frita|99,90","Nordestina|500g de carne do sol, 150g de queijo coalho na brasa, macaxeira frita, vinagrete, arroz tradicional e farofa artesanal|109,90","Cupim Gaúcho|500g de cupim no bafo, pão de alho, maionese caseira, arroz temperado e salada de rúcula com vinagrete|119,90","Chuleta Gaúcha|500g de chuleta na chapa, arroz tradicional, salada de tomate e alface, batata frita e farofa artesanal|109,90"]],
  ["Pratos individuais","",["Chuleta Gaúcha|250g de chuleta grelhada na chapa, arroz carreteiro, batata rústica e farofa artesanal|49,90","Picanha Prime Individual|250g de picanha grelhada na parrilla, arroz carreteiro, vinagrete especial e batata frita|69,90","Ancho do Estanceiro|250g de bife ancho grelhado na brasa, arroz temperado, legumes salteados e farofa artesanal|48,90","Fraldinha na Brasa|250g de fraldinha grelhada, macaxeira amanteigada, vinagrete da casa e arroz branco|49,90","Cupim do Sul|250g de cupim assado lentamente no bafo, arroz temperado, maionese caseira e pão de alho|50,90"]],
  ["Sanduíches artesanais","Todos servem 1 pessoa.",["Cupim Gaúcho|Pão francês, 180g de cupim assado lentamente e desfiado, 30g de queijo prato, alface americana, rúcula, tomate, cebola e maionese da casa. Acompanha 150g de batata frita ou macaxeira frita|44,90","Costela no Bafo Premium|Pão francês, 180g de costela bovina desfiada, alface americana, tomate, cebola e maionese da casa. Acompanha 150g de batata rústica ou macaxeira frita|47,90","Frango na Brasa|Pão francês, 180g de frango desfiado, 30g de queijo muçarela, alface americana, tomate, cebola, bacon crocante e maionese da casa. Acompanha 150g de batata frita|34,90","Charque Nordestino|Pão francês, 150g de charque desfiado, 40g de queijo coalho grelhado, alface americana, tomate, cebola e maionese da casa. Acompanha 150g de macaxeira frita|42,90"]],
  ["Saladas","",["Caprese|Mix de folhas, tomate cereja, queijo de búfala, pesto e manjericão fresco|24,90","Caesar|Mix de alface americana, parmesão, 120g de peito de frango grelhado, croutons e molho caesar artesanal|26,90","Picanha Fit|200g de picanha grelhada em tiras finas sobre mix de folhas, legumes grelhados e molho chimichurri leve|59,90","Nordestina Premium|Mix de folhas, cuscuz nordestino, queijo coalho maçaricado, tomate, cebola roxa e 120g de frango grelhado na brasa|34,90","Mix de Folhas|Tiras de ancho grelhado, ovos, avocado, tomate-cereja e legumes grelhados|49,90"]],
  ["Sobremesas","",["Petit gâteau||22,90","Cheesecake||22,90","Pudim||11,90","Abacaxi com canela assada||12,90","Doce de leite artesanal||9,90","Delícia de abacaxi||14,90"]],
  ["Cervejas","",["Heineken 600 ml||18,50","Amstel 600 ml||15,90","Antarctica Original 600 ml||15,90","Devassa 600 ml||11,90","Stella Artois 600 ml||17,50","Heineken Long Neck||12,00","Heineken Zero Long Neck||13,90","Chopp (copo)||11,90"]],
  ["Whisky","Formas de degustação: puro, com gelo, gelo e água, água de coco, água tônica ou energético.",["Johnnie Walker Red Label||20,90","Ballantine's Finest||18,90","Johnnie Walker Black Label 12 anos||22,90","Chivas Regal 12 anos||24,90","Jack Daniel's Old No. 7||24,90"]],
  ["Bebidas","",["Coca-Cola KS 290 ml||8,00","Coca-Cola Zero KS 290 ml||8,00","Coca-Cola 350 ml||10,00","Coca-Cola Zero 350 ml||10,00","Sprite 350 ml||10,00","Sprite Zero 350 ml||10,00","Fanta Uva 350 ml||10,00","Fanta Laranja 350 ml||10,00","Guaraná 350 ml||10,00","Guaraná Zero 350 ml||10,00","H2O Limoneto 500 ml||12,00","Água tônica 350 ml||10,00","Schweppes 350 ml||10,00","Red Bull||15,00","Água 500 ml||4,00","Água com gás 500 ml||6,00"]],
  ["Sucos da fruta","Laranja, limão, abacaxi com hortelã, mangaba e morango.",["Copo||10,00","Jarra 500 ml||15,00","Jarra 750 ml||20,00","Jarra 1 l||28,00"]],
  ["Sucos de polpa","Maracujá, acerola, goiaba, graviola, cacau, cajá, abacaxi e manga.",["Copo||9,00","Jarra 500 ml||13,00","Jarra 750 ml||17,00","Jarra 1 l||25,00"]],
  ["Drinks clássicos","",["Aperol Spritz|Aperol, espumante e água com gás|27,90","Gin Tônica Premium|Gin, água tônica e especiarias|28,90","Negroni|Gin, Campari e vermute rosso|26,90","Moscow Mule|Vodka, espuma de gengibre e limão|30,90","Caipirinha Tradicional|Cachaça, limão e açúcar|21,90","Caipiroska|Vodka, frutas frescas e açúcar|27,90","Coquetel de frutas|Abacaxi, morango, laranja e um toque da casa, finalizado com chantilly e frutas frescas|18,90"]],
  ["Drinks sem álcool","",["Tropical Fresh|Abacaxi, hortelã e água com gás|16,90","Sunset de Morango|Morango, limão e soda|20,90","Refrescante de Cajá|Polpa de cajá, limão e água com gás|18,90","Água de Coco Tropical|Água de coco, abacaxi, hortelã e gelo|19,90","Coco Berry|Água de coco, morango fresco e hortelã|21,90"]]
 ]},
 {aba:"Aruana · Almoço",grupos:[
  ["Quentinha","",["Pequena (P)||25,00","Média (M)||32,00","Grande (G)||40,00"]],
  ["Almoço","",["Refeição por kg||79,99","Self-service||65,00","Prato feito|3 proteínas|32,00","Prato executivo|2 proteínas|26,00"]]
 ]},
 {aba:"Demais unidades",grupos:[],aviso:"Os cardápios de São José, Santa Lúcia e do almoço da Farolândia entram em breve."}
];
