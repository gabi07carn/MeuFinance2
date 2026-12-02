
// Lista que vai guardar as movimentações
// [] cria uma lista vazia 
let movimentacoes = [];

// function cria uma função
// adicionarMovimentacao nome da função
function adicionarMovimentacao()
 {
    //alert() mostra uma mensagem na tela
    alert(" ADICIONADO COM SUCESSO! ");

    // Pegar a descrição digitada pelo usuário
    // document. representa a página HTML
    // getElementById() procura um elemento pelo seu id
    // .value pega o valor que está dentro do campo
    let descricao = document.getElementById("descricao").value;

    // Pegar o valor digitado pelo usuário
    let valor = document.getElementById("valor").value;

    // Pegar o tipo selecionado
    let tipo = document.getElementById("tipo").value;

    // + Junta os textos com os valores das variáveis.
    alert("Descrição: " + descricao + 
      // \n Pula uma linha na mensagem
        "\nValor: " + valor + 
      "\nTipo: " + tipo);

      // Criar um objeto com os dados da movimentação
    let movimentacao = {
    descricao: descricao,
    // Number(valor) transforma o valor em número
    valor: Number(valor),
    tipo: tipo
    };

    // Adicionar a movimentação na lista
    // push() adiciona uma informação à lista
    movimentacoes.push(movimentacao);

    // Localizar a lista no HTML
    // getElementById Localiza um elemento pelo ID
    let lista = document.getElementById("listaMovimentacoes");

    // Criar um novo item na lista
    // createElement("li") Cria um item de lista
    let item = document.createElement("li");

    // Colocar as informações dentro do item
    // textContent Define o texto do item
    item.textContent = descricao + " - R$ " + valor + " - " + tipo;

    // Adicionar o item na página
    // appendChild, Adiciona o item dentro da lista
    lista.appendChild(item);

    // Mostrar a lista no console
    // console.log() mostra informações no console do navegador
    console.log(movimentacoes);


    // Verificar se a movimentação é uma receita
    // verifica uma condiçao
    // ===, compara se dois valores são iguais
    if (tipo === "receita")  
    {

    // Localizar o campo de receitas
    let receitas = document.getElementById("totalReceitas");

    // Somar o valor da movimentação
    // Number() transforma o valor em número
    // textContent altera o conteúdo exibido na página
    let total = Number(receitas.textContent) + Number(valor);

    // Atualizar o resumo financeiro
    // toFixed(2) mantém duas casas decimais
    receitas.textContent = total.toFixed(2);
    }

    // Verificar se a movimentação é uma despesa
    if (tipo === "despesa") {

    // Localizar o campo de despesas
    let despesas = document.getElementById("totalDespesas");

    // Somar o valor da movimentação
    let total = Number(despesas.textContent) + Number(valor);

    // Atualizar o resumo financeiro
    despesas.textContent = total.toFixed(2);
    }

    // Localizar receitas e despesas
    let receitas = Number(document.getElementById("totalReceitas").textContent);
    let despesas = Number(document.getElementById("totalDespesas").textContent);

    // Calcular o saldo atual
    let saldo = receitas - despesas;

    // Atualizar o saldo na página
    document.getElementById("saldoAtual").textContent = saldo.toFixed(2);

}