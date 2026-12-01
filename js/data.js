/* ===== DADOS CENTRALIZADOS: edite só aqui ===== */
/* Para trocar o conteúdo do site, edite SOMENTE este arquivo (e coloque as imagens em assets/img). */
const SITE={
 instagram:"https://www.instagram.com/espetodosul.oficial/",
 fotoSobre:"assets/img/insta-1.jpg",
 fotoRodizio:"assets/img/insta-3.jpg"   /* troque pela foto do rodízio quando chegar */            /* ex.: "assets/img/sobre.jpg" */
};
/* Galeria do Instagram: até 8 itens. Ex.: {src:"assets/img/insta-1.jpg",alt:"Picanha na brasa"} */
const GALERIA=[
 {src:"assets/img/insta-1.jpg",alt:"Cortes de carne assados no espeto, com a churrasqueira ao fundo"},
 {src:"assets/img/insta-2.jpg",alt:"Espeto com carnes assadas"},
 {src:"assets/img/insta-3.jpg",alt:"Espeto com três cortes de carne"}
];
const COMUM=["Quentinha","Marmita","Comida por quilo","Buffet"];
const UNIDADES=[
 {id:"sao-jose",foto:"assets/img/unidade-sao-jose.jpg",nome:"São José",endereco:"Rua Lagarto, 1741, Centro, Aracaju - SE",
  tel:"(79) 99899-5757",whatsapp:{confirmado:true,numero:"5579998995757"},
  servicos:COMUM,rodizio:null,
  horarios:[{rotulo:"Seg a dom e feriados",valor:"10h às 16h"}],horariosConfirmados:true},
 {id:"aruana",foto:"assets/img/unidade-aruana.jpg",nome:"Aruana",endereco:"Rua Maria Vasconcelos de Andrade, 1478-1650, Aruana, Aracaju - SE",
  tel:"(79) 99816-4661",telSecundario:"(79) 3027-7411",
  whatsapp:{confirmado:true,numero:"5579998164661"},
  servicos:["Quentinha","Buffet","Comida por quilo","Self-service","Prato feito","Prato executivo"],rodizio:null,
  horarios:[{rotulo:"Seg a dom e feriados",valor:"10h às 16h (somente almoço)"}],horariosConfirmados:true},
 {id:"santa-lucia",foto:"assets/img/unidade-santa-lucia.jpg",nome:"Santa Lúcia",endereco:"Rua Melchisedeck da Graça Fernandes, 89, Santa Lúcia/Jabotiana, Aracaju - SE",
  tel:"(79) 99861-4768",whatsapp:{confirmado:true,numero:"5579998614768"},
  servicos:COMUM,rodizio:["Almoço: R$ 80 (sex, sáb, dom e feriados)"],
  horarios:[{rotulo:"Seg a dom e feriados",valor:"10h às 16h"}],horariosConfirmados:true}
];
/* Farolândia fechou: dados antigos (inclusive o cardápio da noite) em docs/arquivo-data-com-farolandia.js */
/* Cardápio por unidade. Linha de item: "nome|descrição|preço" */
const CARDAPIO=[
 {aba:"Aruana · Almoço",grupos:[
  ["Quentinha","Em todas as unidades. Só carne ou mista (boi, frango, toscana e porco).",["Pequena (P)|2 proteínas|","Média (M)|3 proteínas|","Grande (G)|4 proteínas|"]],
  ["Almoço","",["Refeição por kg||79,99","Self-service||65,00","Prato feito|3 proteínas|32,00","Prato executivo|2 proteínas|26,00"]]
 ]},
 {aba:"Demais unidades",grupos:[],aviso:"Todas as unidades servem quentinha P (2 proteínas), M (3) e G (4), só carne ou mista (boi, frango, toscana e porco). O cardápio de São José e Santa Lúcia entra em breve."}
];
