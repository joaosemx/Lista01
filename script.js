
var escolha =  prompt('escolha que exercício você quer ver:')

if (escolha == 1) {
    exercicio1();
} else if (escolha == 2) {
    exercicio2();
} else if (escolha == 3) {
    exercicio3();
} else if (escolha == 4) {
    exercicio4();
} else if (escolha == 5) {
    exercicio5();
} else if (escolha == 6) {
    exercicio6();
} else if (escolha == 7) {
    exercicio7();
} else if (escolha ==8) {
    exercicio8();
} else if (escolha == 9) {
    exercicio9();
} else if (escolha == 10) {
    exercicio10();
}

function exercicio1() {

    var nome = prompt('Qual seu nome?')
    var sobrenome = prompt('Qual seu sobrenome?')

!alert('seu nome completo é ' + nome + " " + sobrenome)
}


function exercicio2() {

    const resposta = confirm('Pressione o botão "OK"\nPara visualizar o nome da disciplina');
    var nomed =  "Fundamentos de Web Design II"

    if(resposta) {
        document.write("<p>" + nomed + "</p>")
    }

}


function exercicio3 () {

    var nome = prompt("Qual seu nome completo?");
    var idade = prompt("Qual sua idade?");

    if (idade >= 18) {
        !alert(nome + ", você já possui a idade para tirar a carteira de motorista");
    } else {
        !alert(nome + ", você não possui a idade para tirar a carteira de motorista")
    }
    
}

function exercicio4 () {
    
    var nota1 = Number(prompt("Qual sua nota do 1 Bimestre"));
    var nota2 = Number(prompt("Qual sua nota do 2 Bimestre"));
    var notaf = nota1 + nota2
    console.log(notaf)

    if(notaf >= 60) {
        !alert("Você foi aprovado!");
    } else if (notaf < 60){
        !alert("Você foi reprovado!");
    }
}

function exercicio5() {

    var nome = prompt("Qual o seu nome completo");

    !alert("A quantidade de carácteres no seu nome é de: " + nome.length);
}

function exercicio6() {

    var nome = prompt("Qual seu nome?")

    document.write("<p style='color : red; font-size : 20px; text-align : center'>" + nome + "</p>")
}

function exercicio7() {
    
    var r = Number(prompt("Qual o valor do Red:"))
    var g = Number(prompt("Qual o valor do Green:"))
    var b = Number(prompt("Qual o valor do Blue:"))

    document.write(`<p style=' color : rgb(${r}, ${g}, ${b})'> Fundamentos de Web Design II </p>`)
}

function exercicio8() {

    var nome = prompt("Qual seu nome completo?");

    !alert(nome.toUpperCase());
}

function exercicio9() {

    var expressao = prompt("Digite a expressao desejada")

    var resultado = eval(expressao);

    !alert('o resultado da expressão é ' + resultado);

}

function exercicio10() {

    var nome = prompt("Qual o seu nome completo?");
    var numero = Number(prompt("Quantas vezes?"));

    for(var i = 0; i < numero; i++) {
        document.write("<p>"+ nome + "</p>");
    }

}