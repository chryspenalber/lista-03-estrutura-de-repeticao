//exercício 1

function exercicio1() {

  let nota = parseInt(document.getElementById('numero-inserido').value)
  let resNumero = document.getElementById('res-numero')

  while (nota < 0 || nota > 5 || isNaN(nota)) {
    alert("Valor inválido. Tente novamente.");
    resNumero.innerText = `Digite um valor entre 0 e 5.`
    return
  }

  resNumero.innerText = `Você digitou um número válido: ${nota}`

}

//exercício 2

function exercicio2() {

  let userName = document.getElementById('user').value
  let password = document.getElementById('password').value
  let resSenha = document.getElementById('res-senha')

  while (userName === password) {
    alert("Nome de usuário e senha não podem ser iguais.")
    resSenha.innerText = "Usuário e senha devem ser diferentes."
    resSenha.style.color = '#da0f00'
    return
  }
  resSenha.style.color = '#238b00'
  resSenha.innerText = "Usuário e senha válidos."
}

//exercício 3

function exercicio3() {
  let nome = ""
  let idade = 0
  let salario = 0
  let sexo = ""
  let eCivil = ""
  let resInfo = document.getElementById('res-info')

  while (nome.length <= 3 ||
    idade < 0 || idade > 150 ||
    salario <= 0 || !(sexo === "f" || sexo === "m") ||
    !(eCivil === "s" || eCivil === "c" || eCivil === "v" || eCivil === "d")
  ) {

    nome = prompt("Digite o nome (mínimo de 3 caracteres):")
    idade = parseInt(prompt("Sua idade (entre 0 e 150):"));
    salario = parseFloat(prompt("Seu salário (maior que zero):"));
    sexo = prompt("Seu sexo ('f' ou 'm'):").toLowerCase();
    eCivil = prompt("Seu estado civil ('s', 'c', 'v' ou 'd'):").toLowerCase()

    if (
      nome.length <= 3 ||
      idade < 0 || idade > 150 ||
      salario <= 0 ||
      !(sexo === "f" || sexo === "m") ||
      !(eCivil === "s" || eCivil === "c" || eCivil === "v" || eCivil === "d")
    ) {
      alert("❌ Um ou mais valores inválidos. Tente novamente.");
    }

  }

  resInfo.innerHTML = `Dados validados com sucesso!
   <p>Nome: ${nome}</p>
   <p>idade: ${idade}</p>
   <p>salario: ${salario}</p>
   <p>sexo: ${sexo}</p>
   <p>Estado Civil: ${eCivil}</p>
   `
}

//exercício 4

function exercicio4() {
  let popA = 80000
  let popB = 200000
  let anos = 0
  const crescimentoA = 1.03
  const crescimentoB = 1.015

  let resAnos = document.getElementById('res-anos')


  while (popA < popB) {
    popA *= crescimentoA
    popB *= crescimentoB
    anos++
  }

  resAnos.innerText = `Serão necessários ${anos} anos para que o país A alcance a população de B.  
  \nPopulação final de A: ${Math.round(popA)} habitantes
  \nPopulação final de B: ${Math.round(popB)} habitantes`

}

//exercício 5

function exercicio5() {
  let populacaoA = parseInt(document.getElementById('pop-A').value)
  let populacaoB = parseInt(document.getElementById('pop-B').value)
  let crescA = parseFloat(document.getElementById('cresc-A').value)
  let crescB = parseFloat(document.getElementById('cresc-B').value)
  let resAnos2 = document.getElementById('res-anos2')
  let anos2 = 0

  if (populacaoA <= 0 || populacaoB <= 0 || crescA < 0 || crescB < 0 || (populacaoA > populacaoB)) {
    alert("Um ou mais valores incorretos.")
    resAnos2.innerText = "O País A deve ter a população menor que B e os valores não podem ser negativos."
    resAnos2.style.color = "#c40000"
    return
  }

  if (crescA === crescB || crescA < crescB) {
    alert("A taxa de crescimento do País A deve ser maior que o país B.")
    resAnos2.innerText = "A taxa de crescimento do País A deve ser maior que o país B, senão A nunca alcançará B."
    resAnos2.style.color = "#c40000"
    return
  }

  while (populacaoA < populacaoB) {
    populacaoA = populacaoA + populacaoA * (crescA / 100)
    populacaoB = populacaoB + populacaoB * (crescB / 100)
    anos2++
  }

  resAnos2.style.color = "#000"
  resAnos2.innerText = `Serão necessários ${anos2} anos para que o país A alcance a população de B.  
  \nPopulação final de A: ${Math.round(populacaoA)} habitantes
  \nPopulação final de B: ${Math.round(populacaoB)} habitantes`

}

//exercício 6

function exercicio6() {

  let numeros = 1
  let vertical = document.getElementById("res-imprime-vertical")
  let horizontal = document.getElementById("res-imprime-horizontal")

  while (numeros <= 15) {
    horizontal.innerHTML += `${numeros}&nbsp;`
    numeros++
  }

  numeros = 1

  while (numeros <= 15) {
    vertical.innerText += `${numeros} \n `
    numeros++
  }

}

//exercício 7

function exercicio7() {

  let imprimeMaior = document.getElementById('res-mostra-maior')
  let maior = -Infinity; // começa com o menor valor possível

  for (let i = 1; i <= 5; i++) {
    let numero = parseInt(prompt(`Digite o ${i}º número:`));

    if (numero > maior) {
      maior = numero;
    }
  }

  imprimeMaior.innerText = `O maior número é: ${maior}`;
}

//exercício 8

function exercicio8() {

  let imprimeResultado = document.getElementById('res-soma-media')
  let media = 0
  let soma = 0

  for (let i = 1; i <= 5; i++) {
    let numero = parseInt(prompt(`Digite o ${i}º número:`));

    soma += numero
  }

  media = soma / 5

  imprimeResultado.innerText = `A soma dos números informados é ${soma} e a média entre eles é ${media}`;
}

//exercício 9

function exercicio9() {

  let imprimeImpares = document.getElementById('res-impares')

  for (let i = 1; i <= 50; i++) {
    if (i % 2 !== 0) {
      imprimeImpares.innerHTML += `${i} &nbsp;`
    }
  }
}

//exercício 10

function exercicio10() {

  let num1 = parseInt(document.getElementById('num-1').value)
  let num2 = parseInt(document.getElementById('num-2').value)
  let imprimeIntervalo = document.getElementById('res-intervalo')

  let inicio = Math.min(num1, num2)
  let fim = Math.max(num1, num2)

  for (let i = inicio + 1; i < fim; i++) {
    // Se não for o último número do intervalo, adiciona o hífen
    if (i < fim - 1) {
      imprimeIntervalo.innerHTML += ` ${i} - `;
    } else {
      imprimeIntervalo.innerHTML += ` ${i}`; // último número, sem hífen
    }
  }

}

//exercício 11

function exercicio11() {

  let number1 = parseInt(document.getElementById('number-1').value)
  let number2 = parseInt(document.getElementById('number-2').value)
  let imprimeInterv = document.getElementById('res-interv')

  let start = Math.min(number1, number2)
  let end = Math.max(number1, number2)
  let soma = 0

  for (let i = start + 1; i < end; i++) {
    // Se não for o último número do intervalo, adiciona o hífen
    if (i < end - 1) {
      imprimeInterv.innerHTML += ` ${i} - `;
    } else {
      imprimeInterv.innerHTML += ` ${i}`; // último número, sem hífen
    }

    soma += i    
  }

imprimeInterv.innerHTML += ` e a soma desses números é igual a ${soma}`

}

//exercício 12

function exercicio12() {

  let numeroTabuada = parseInt(document.getElementById('n-tabuada').value)
  let imprimeTabuada = document.getElementById('res-tabuada')

  for (let i = 1; i <= 10; i++) {
    imprimeTabuada.innerText += `${numeroTabuada} x ${i} = ${numeroTabuada*i}\n`
  }
}

//exercício 13

function exercicio13() {

  let base = parseInt(document.getElementById("base").value)
  let expoente = parseInt(document.getElementById("expoente").value)
  let imprimePotencia = document.getElementById('res-potencia')
  let potencia = 1

  for (let i = 1; i <= expoente; i++) {
    potencia *= base    
  }

  imprimePotencia.innerText = `${base} elevado à ${expoente}ª potência é igual a: ${potencia}`
}

//exercício 14

function exercicio14() {

  let imprimeParEImpar = document.getElementById("res-par-e-impar")

  let numerosPares = []
  let numerosImpares = []

  for (let i = 1; i <= 6; i++) {
    let n = parseInt(prompt(`Digite o ${i}º número:`))

    if (isNaN(n)) {
      alert("Digte um número válido.")
      return
    }

    if (n % 2 === 0) {
      numerosPares.push(n)
    } else {
      numerosImpares.push(n)
    }
  }

  imprimeParEImpar.innerText =
    `Foram digitados ${numerosPares.length} números pares: ${numerosPares.join(", ")}\n` + `Foram digitados ${numerosImpares.length} números impares: ${numerosImpares.join(", ")}`
}

//exercício 15

function exercicio15() {
  let imprimeFibonacci = document.getElementById("res-fibonacci")
  let termo = parseInt(document.getElementById("termo").value)
  let fibonacci = [0, 1]
  for (let i = 2; i <= termo; i++) {
    fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2]
  }

  imprimeFibonacci.innerText = `Série até o ${termo}º termo: ${fibonacci.join(", ")}`
}

// exercício 16

function exercicio16() {
  let imprimeFibonacci2 = document.getElementById("res-fibonacci2")
  let fibonacci2 = [0, 1]
  let limite = 500

  while (fibonacci2[fibonacci2.length - 1] <= limite) {
    let proximo = fibonacci2[fibonacci2.length - 1] + fibonacci2[fibonacci2.length - 2]
    fibonacci2.push(proximo)
  }

  // Mostra todos separados por vírgula
  imprimeFibonacci2.innerText = fibonacci2.join(", ")
}

// exercício 17

function exercicio17() {
  let imprimeFatorial = document.getElementById("res-fatorial")
  let fatorial = parseInt(document.getElementById("fatorial").value)

  let listaFatorial = [fatorial]

  for (let i = fatorial; i > 1; i--) {
    listaFatorial.push(i - 1) // adiciona o próximo número
  }

  let totalFatorial = 1

  for (let i = 0; i < listaFatorial.length; i++) {
    totalFatorial *= listaFatorial[i]
  }


  imprimeFatorial.innerText = `${fatorial}! = ${listaFatorial.join(" x ")} = ${totalFatorial}`

}

// exercício 18

function exercicio18() {
  
  let qtdN = parseInt(document.getElementById("n-quantidade").value)
  let resQuantidade = document.getElementById("res-quantidade")
  let listaN = []

  for (let i = 1; i <= qtdN; i++) {
    let numerosAdd = parseInt(prompt(`Digite o ${i}º número:`))
    listaN.push(numerosAdd)
  }
 
  let maiorN = Math.max(...listaN)
  let menorN = Math.min(...listaN)

  let somaN = listaN.reduce((acumulador, numero) => acumulador + numero, 0)

  resQuantidade.innerHTML = `Os números informados foram: ${listaN}. <br> 
  O maior número é <b>${maiorN}</b><br>
  O menor é <b>${menorN}</b><br>
  A soma deles é <b>${somaN}</b>.`
}

// exercício 19

function exercicio19() {

  let nQtd = parseInt(document.getElementById("n-quant").value)
  let resQuant = document.getElementById("res-quant")
  let listaNum = []

  for (let i = 1; i <= nQtd; i++) {
    let numerosAdd = parseInt(prompt(`Digite o ${i}º número(Entre 0 e 1000):`))

    listaNum.push(numerosAdd)

    if (numerosAdd < 0 || numerosAdd > 1000) {
      alert("Escolha números entre 0 e 1000 apenas.")
      return
    }
  }

  let maiorNum = Math.max(...listaNum)
  let menorNum = Math.min(...listaNum)

  let somaNum = listaNum.reduce((acumul, n) => acumul + n, 0)

  resQuant.innerHTML = `Os números informados foram: ${listaNum}. <br> 
  O maior número é <b>${maiorNum}</b><br>
  O menor é <b>${menorNum}</b><br>
  A soma deles é <b>${somaNum}</b>.`
}

// exercício 20

function exercicio20() {

  let imprimeFatorial2 = document.getElementById("res-fatorial2")
  let fatorial2 = parseInt(document.getElementById("fatorial2").value)

  let listaFatorial2 = [fatorial2]

  for (let i = fatorial2; i > 1; i--) {
    listaFatorial2.push(i - 1) // adiciona o próximo número
  }

  let totalFatorial2 = 1

  for (let i = 0; i < listaFatorial2.length; i++) {
    totalFatorial2 *= listaFatorial2[i]
  }


  imprimeFatorial2.innerText = `${fatorial2}! = ${listaFatorial2.join(" x ")} = ${totalFatorial2}`
}



