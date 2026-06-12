// 1. Seleciona o botão no HTML através do ID
const botao = document.getElementById('btnMensagem');

// 2. Define a função que será executada no clique
function exibirMensagem() {
    alert('Atividade da Semana 08 de FrontEnd realizada.');
}

// 3. Associa a função ao evento de clique do botão
botao.onclick = exibirMensagem; 