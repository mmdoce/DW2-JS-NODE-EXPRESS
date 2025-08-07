// VARIÁVEIS PODEM SER DECLARADAS DE 3 FORMAS:
// VAR, LET e CONST
// VAR: No geral evite o seu uso, pode não ser muito seguro.
// LET: Utilize quando for necessário reatribuir o valor da variável.
// CONST: Utileze quando NÃO precisar reatribuir o valor da variável.
 
// var nome = "Diego"
// var nome = "Maria"
// let cidade = "registro"
// let cidade = "Pariquera" // NÃO PODE
// let endereco
// endereco = "Rua tal..."
// const idade // NÃO PODE
// const idade = 18
// idade = 20 // NÃO PODE

//Tipos de funções
//Função simples:

const message = "<h2>Olá! Bem-vindo! Essa é sua primeira função!</h2>"

function showmesnsager(){
    
    document.write("<h2>Olá bem vindo, essa é sua primeira função</h2>")

}
//invocando a função
showmesnsager();

//Funções parametros 
const user = "emy sop"

function usermessage(user){
    //Essa função recebe um parametro 
    document.write(`<h2>O que voce deseja fazer hoje,
        ${user}?</h2>`);
        //${} -> tamplede string / literal string 
        //É usado para inserir variavel dentro de string (crase``)
}

usermessage(user);