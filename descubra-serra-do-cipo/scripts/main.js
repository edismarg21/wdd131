
// ===== MENU DE NAVEGAÇÃO =====
const botaoMenu = document.getElementById('menu-botao');
const navegacao = document.getElementById('navegacao');

if (botaoMenu && navegacao) {
    botaoMenu.addEventListener('click', function() {
        if (navegacao.style.display === 'block') {
            navegacao.style.display = 'none';
            botaoMenu.setAttribute('aria-label', 'Abrir menu');
        } else {
            navegacao.style.display = 'block';
            botaoMenu.setAttribute('aria-label', 'Fechar menu');
        }
    });
}


// ===== NOVO CÓDIGO PARA A RUBRICA =====

// 9. Função + 11. Condicional
function verificarHorario() {
    const agora = new Date().getHours();
    let periodo;
    
    if (agora >= 6 && agora < 12) {
        periodo = "manhã";
    } else if (agora >= 12 && agora < 18) {
        periodo = "tarde";
    } else {
        periodo = "noite";
    }
    
    console.log(`Boa ${periodo}! Bem-vindo(a) à Serra do Cipó!`);
}
verificarHorario();

// 12. Objeto JavaScript
const lugar = {
    nome: "Serra do Cipó",
    regiao: "Minas Gerais",
    famosoPor: "Cachoeiras e trilhas"
};
console.log("Objeto lugar:", lugar);

// 13. Array + Método de Array
const pontosTuristicos = [
    "Véu da Noiva",
    "Serra Morena",
    "Pedra do Elefante"
];

const emMaiusculo = pontosTuristicos.map(p => p.toUpperCase());
console.log("Pontos turísticos:", emMaiusculo);

// 14. Template Literals
const mensagem = `Conheça ${pontosTuristicos.length} lugares incríveis na ${lugar.nome}!`;
console.log(mensagem);

// 15. localStorage
localStorage.setItem('ultimoAcesso', new Date().toLocaleString());
console.log("Último acesso salvo:", localStorage.getItem('ultimoAcesso'));
