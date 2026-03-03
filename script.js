// function calculaDesconto(){
// const precoPruduto = Number(document.getElementById("valorProduto").value);
// const precoDesconto = Number(document.getElementById("desconto").value)
// const resultado = precoPruduto - (precoPruduto * precoDesconto) .toFixed(2);

//  document.getElementById("resultado").innerText = ` O preço do seu produto ${precoPruduto} Mais com desconto: ${resultado}`

// console.log(typeof  resultado);
// }




let valorReais = Number(prompt("Digite o valor em R$ reais:"));
const taxaDolar = 5.15;

const resultadoDolar = valorReais / taxaDolar;

alert(
  `Com ${valorReais} você pode comprar US ${resultadoDolar.toFixed(2)} Dolares `,
);




let valorConta = Number(prompt("Valor total da conta: "));
let qtdPessoas =  Number(prompt("Qual a quantidade de pessoas para dividir a conta:"))

const valorPorPessoa =  valorConta / qtdPessoas ;

alert(`"A conta de ${valorConta} dividida por ${qtdPessoas} pessoas resulta
em R$ ${valorPorPessoa.toFixed(2)} para cada".`)



let distanciaKM = Number(prompt("Qual a distancia da viagem"));
let consumoKml = Number(prompt("Quanto o carro faz por litro"));
let precoCombustivel = Number (prompt("Preço do litro"));

const custototal = (distanciaKM / consumoKml) * precoCombustivel;

alert(`Para percorrer ${distanciaKM}, voce gastara ${custototal.toFixed(2)}`)
console.log(`Para percorrer ${distanciaKM}, vocce gastara ${custototal.toFixed(2)}`)

let pesoKg = Number(prompt("Digite seu peso:"));
let alturaM = Number(prompt("Digite seu altura:"));
const resultadoIMC =  pesoKg / (alturaM * alturaM);
alert(`Seu IMC calculado é: ${resultadoIMC.toFixed(2)}`)






let nomeEmail =  prompt("Digite seu nome:");
let sobrenomeEmail =  prompt("Digite seu sobrenome:");
let anoEmail =  prompt("Digite seu ano:");
let emailFinal ="@facinpro.com.br"

const emailCompleto = nomeEmail + sobrenomeEmail + anoEmail + emailFinal
prompt(`E-mail gerado com sucesso: ${emailCompleto}`)


