// Utilize este array para trabalhar com a lista de tarefas
let tarefas = [];

function adicionarLista(){
    // Selecionando o elemento input
    const campoTarefa = document.getElementById("inputTarefa");
    let textoTarefa = campoTarefa.value;

    // Limpando espaços e colocando em maiúsculas
    textoTarefa = textoTarefa.trim().toUpperCase();

    // Verificando se o campo está vazio
    if (textoTarefa === "") {
        alert("Digite uma tarefa válida!");
        return;
    }

    // Verificando se a tarefa já existe
    if (tarefas.includes(textoTarefa)) {
        alert("Essa tarefa já foi adicionada!");
        campoTarefa.value = "";
        return;
    }

    // Adicionando no array tarefas
    tarefas.push(textoTarefa);
    
    // Chamando a função para incluir a tarefa na lista HTML
    incluirTarefaLista(textoTarefa);
       
    // Limpando o campo de entrada após a inclusão
    campoTarefa.value = "";
}

function incluirTarefaLista(textoTarefa){

    // Selecionando a lista
    const listaTarefas = document.getElementById("listaTarefas");
    
    // Criando o item da lista
    const novaTarefa = document.createElement("li");
    
    // Colocando o texto da tarefa
    novaTarefa.textContent = textoTarefa;

    // Adicionando classe ao item
    novaTarefa.classList.add("item-tarefa");
    
    // Incluindo o item na lista
    listaTarefas.appendChild(novaTarefa);

//Incluindo o texto e botão de excluir no novo item da lista
novaTarefa.innerHTML = `
<span>${textoTarefa}</span>
<div class="divLixeira">
    <img class="btnLixeira" onclick="excluirTarefa(this)" src="lixeira.png">
</div>`
}

function limparLista() {
    // Limpando o array
    tarefas = [];

    // Limpando a lista da tela
    const listaTarefas = document.getElementById("listaTarefas");
    listaTarefas.innerHTML = "";
}

//Função para limpar toda a lista de tarefas
function limparLista() {
    // Limpa o array
    tarefas = [];

    // Limpa a lista exibida na tela
    const listaTarefas = document.getElementById("listaTarefas");
    listaTarefas.innerHTML = "";
}

// Função para ordenar a lista de tarefas
function ordenarLista() {
    // Ordena o array em ordem alfabética
    tarefas.sort();

    // Limpa a lista atual
    const listaTarefas = document.getElementById("listaTarefas");
    listaTarefas.innerHTML = "";

    // Recria a lista já ordenada
    tarefas.forEach(function(tarefa) {
        incluirTarefaLista(tarefa);
    });
}

function excluirTarefa(tarefa){
    const tarefaClicada = tarefa.closest("li");
    textoTarefa=tarefaClicada.textContent.trim();
    tarefas = tarefas.filter(tarefa => tarefa != textoTarefa);
    tarefaClicada.remove();
}
