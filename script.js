// Instruções Gerais: Resolva os exercícios abaixo aplicando os métodos nativos de arrays do
// JavaScript sobre as estruturas fornecidas. Evite utilizar laços tradicionais ( for ou while ) nesta
// atividade.
// Exercício 1: .forEach() — Exibição de Logs do Sistema
// Objetivo: Percorrer uma lista para executar uma ação direta (exibição no console), sem precisar criar um
// novo array.
// Contexto: Você precisa exibir no painel de monitoramento os status dos servidores da empresa.
// Dados base:
const servidores = [
  { nome: "Servidor Web", status: "Online", cpu: 45 },
  { nome: "Banco de Dados", status: "Online", cpu: 78 },
  { nome: "Servidor de Backup", status: "Offline", cpu: 0 },
  { nome: "API Pagamentos", status: "Online", cpu: 92 },
];

// 1. Utilize o método .forEach() para percorrer a lista servidores .
// 2. Para cada servidor, exiba no console: "Servidor: [nome] - Status: [status]" .
// 3. Dentro do mesmo .forEach() , adicione um if : se o uso de cpu for maior que 80 , exiba
// imediatamente a mensagem "ALERTA: Alto consumo de CPU no [nome]!" .

servidores.forEach((servidor) => {
  console.log("Servidor:" + servidor.nome + "- Status:" + servidor.status);

  if (servidor.cpu > 80) {
    console.log("ALERTA: Alto consumo de CPU no " + servidor.nome + "!");
  }
 });

// ATIVIDADE 2
// Exercício 2: .map() — Reajuste de Preços no E-commerce
// Objetivo: Transformar os elementos de uma lista e gerar um novo array modificado, mantendo a lista
// original intacta.
// Contexto: A loja de informática vai aplicar um aumento de 10% nos preços de todos os periféricos devido
// à alta do dólar.

// Dados base:
const produtos = [
  { nome: "Mouse Gamer", preco: 150 },
  { nome: "Teclado Mecânico", preco: 300 },
  { nome: "Headset USB", preco: 200 },
  { nome: "Mousepad XL", preco: 80 },
];

// 1. Utilize o método .map() para criar uma nova lista chamada produtosReajustados .
// 2. Cada objeto na nova lista deve manter o mesmo nome , mas ter o preco multiplicado por 1.10
// (aumento de 10%).
// 3. Exiba no console a lista original ( produtos ) e a nova lista ( produtosReajustados ) para
// comprovar que a original não foi alterada.

const produtosReajustados = produtos.map((prod) => {
  return {nomeNovo: prod.nome, valor: prod.preco * 1.10}
  
});
console.log(
    "Lista original:", produtos);
console.log("Nova lista", produtosReajustados);

//ATIVIDADE 3
// Exercício 3: .filter() — Triagem de Candidatos
// Objetivo: Criar uma nova lista contendo apenas os itens que atendem a uma ou mais condições lógicas.
// Contexto: O setor de RH precisa filtrar os candidatos aprovados na etapa técnica para uma vaga de
// Desenvolvedor Júnior.
// Dados base:
const candidatos = [
{ nome: "Lucas", notaTecnica: 8.5, possuiPortfolio: true },
{ nome: "Mariana", notaTecnica: 6.0, possuiPortfolio: true },
{ nome: "Pedro", notaTecnica: 9.0, possuiPortfolio: false },
{ nome: "Juliana", notaTecnica: 7.5, possuiPortfolio: true },
{ nome: "Rafael", notaTecnica: 5.5, possuiPortfolio: false }
];

// 1. Utilize o método .filter() para gerar uma nova lista chamada aprovados .
// 2. O critério de aprovação é: ter notaTecnica maior ou igual a 7.0 E ( && ) possuiPortfolio
// igual a true .
// 3. Exiba no console a lista aprovados .

const aprovados = candidatos.filter((fulanos) =>{
return fulanos.notaTecnica >=7 && fulanos.possuiPortfolio === true
});
console.log('Lista de aprovados:', aprovados );

//ATIVIDADE 4 
// Exercício 4: .find() — Busca de Usuário por ID
// Objetivo: Localizar e retornar o primeiro objeto exato que corresponda a um identificador único.

// Contexto: Um sistema de suporte técnico precisa localizar a ficha de um cliente específico pelo seu
// código de matrícula para abrir um chamado.
// Dados base:
const clientes = [
{ id: 101, nome: "Empresa Alpha", plano: "Básico" },
{ id: 102, nome: "Tech Solutions", plano: "Enterprise" },
{ id: 103, nome: "Comércio Silva", plano: "Pro" },
{ id: 104, nome: "Inova Web", plano: "Enterprise" }
];

// 1. Crie uma variável idBuscado = 103 .
// 2. Utilize o método .find() para buscar o cliente cujo id seja igual a idBuscado e salve o
// resultado na variável clienteEncontrado .
// 3. Faça uma verificação com if : se clienteEncontrado existir, exiba "Cliente localizado:
// [nome] - Plano: [plano]" . Caso contrário ( undefined ), exiba "Cliente não encontrado
// no sistema." .
// 4. Teste extra: Altere idBuscado para 999 e rode o código novamente para validar o tratamento
// de erro.
const idBuscado = 103;
const clienteEncontrado =  clientes.find((buscado) =>
buscado.id === idBuscado);

if (clienteEncontrado) {
  console.log("Cliente localizado: " , clienteEncontrado.nome , " - Plano: " , clienteEncontrado.plano);
} else {
  console.log("Cliente não encontrado no sistema.");
}

//ATIVIDADE 5
// Objetivo: Percorrer uma lista de objetos e acumular seus valores em um único número final.
// Contexto: Ao final do expediente, o sistema do caixa precisa somar o valor total de todas as vendas
// realizadas no dia.
// Dados base:
const vendasDoDia = [
{ idVenda: 1, produto: "Cabo HDMI", valor: 35.00 },
{ idVenda: 2, produto: "SSD 480GB", valor: 240.00 },
{ idVenda: 3, produto: "Fonte 500W", valor: 310.00 },
{ idVenda: 4, produto: "Pendrive 64GB", valor: 45.00 }
];

// 1. Utilize o método .reduce() para somar a propriedade valor de todos os objetos da lista
// vendasDoDia .
// 2. Lembre-se de definir o valor inicial do acumulador como 0 .
// 3. Armazene o resultado em uma constante faturamentoTotal e exiba no console:
// "Faturamento total do dia: R$ [faturamentoTotal]" .
 
const faturamentoTotal = vendasDoDia.reduce((acumulador, venda) =>
acumulador + venda.valor, 0);

console.log("Faturamento total do dia: R$", faturamentoTotal);

//ATIVIDADE 6
// Exercício 6: Comparativo Prático (.forEach() vs .map())
// Objetivo: Demonstrar na prática por que .forEach() retorna undefined enquanto .map() retorna
// um novo array preenchido.
// Contexto: Um desenvolvedor júnior tentou gerar uma lista formatada de e-mails corporativos, mas
// cometeu um erro clássico ao escolher o método de array.
// Dados base:

const funcionarios = ["ana.silva", "carlos.souza", "beatriz.lima"];

// 1. Tentativa com .forEach() : Tente armazenar o retorno de um .forEach() em uma variável
// listaComForEach , tentando retornar funcionario + "@empresa.com.br" dentro da função.
// Exiba listaComForEach no console e observe o resultado ( undefined ).
// 2. Solução com .map() : Agora faça exatamente a mesma operação utilizando .map() e
// armazene na variável listaComMap . Exiba listaComMap no console.
// 3. Pergunta de fixação (para responder em comentário no código): Com base no que foi
// exibido no console, qual é a diferença fundamental entre o que .forEach() e .map()
// devolvem após executarem?

const listaComForEach = funcionarios.forEach ((nomes) => {
return funcionarios + "@empresa.com.br"});
 console.log( listaComForEach);

 const listaComMap = funcionarios.map((nomes)=>{
return funcionarios + "@empresa.com.br"});
console.log(listaComMap);

 