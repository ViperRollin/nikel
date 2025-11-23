const nome = "Victor Luiz Toledo";
let nome2 = "";
let testepessoa = {
    nome: "Victor Luiz Toledo",
    idade: "29",
    trabalho: "Vendedor",
}

let nomes = ["Victor Luiz Toledo", "Susane dos Anjos", "Jairo Luiz Toledo"];

let pessoasListaVazia

let pessoas = [
    {
        nome: "Victor Luiz Toledo",
        idade: "29",
        trabalho: "Vendedor",  
    },
    {
        nome: "Susane dos Anjos",
        idade: "49",
        trabalho: "Artista",
    }
];

function alterarNome() {
    nome2 = "Susane dos Anjos";
    console.log("Valor alterado:");
    console.log(nome2);
}

function recebeEalteraNome(novoNome) {
    nome2 = novoNome;
    console.log("Valor recebendo um nome:");
    console.log(nome2);
}

function imprimirPessoa(pessoa) {
    console.log(pessoa)

    console.log("Nome");
    console.log(pessoa.nome);

    console.log("Idade");
    console.log(pessoa.trabalho);

}

function adicionarPessoa(pessoa) {
    pessoas.push(pessoa);
}

function imprimirPessoas() {
    console.log("-----IMPRIMIR PESSOAS-----")
    pessoas.forEach((item) => {
        console.log("Nome");
        console.log(item.nome);

        console.log("Idade");
        console.log(item.idade);

        console.log("Trabalho");
        console.log(item.trabalho);
    })
}

imprimirPessoas();

adicionarPessoa({
    nome: "Jairo Luiz Toledo",
    idade: "64",
    trabalho: "Autônomo"
});

imprimirPessoas();



//imprimirPessoa(testepessoa);

//imprimirPessoa({
//    nome: "Susane dos Anjos",
//    idade: "49",
//    trabalho: "Artista"
//});


//recebeEalteraNome("Laura dos Anjos");
//recebeEalteraNome("Susane dos Anjos")

//alterarNome();