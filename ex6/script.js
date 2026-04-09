const perguntas = [
    {
        pergunta: "Qual é o nome completo do criador do Superman?",
        opcoes: [
            { texto: "Jerry Siegel e Joe Shuster", correto: true },
            { texto: "Stan Lee e Jack Kirby", correto: false },
            { texto: "Bob Kane e Bill Finger", correto: false },
            { texto: "Steve Ditko e Stan Lee", correto: false }
        ]
    },
    {
        pergunta: "Em que ano foi lançado o primeiro jogo da série The Legend of Zelda?",
        opcoes: [
            { texto: "1985", correto: true },
            { texto: "1987", correto: false },
            { texto: "1988", correto: false },
            { texto: "1986", correto: false }
        ]
    },
    {
        pergunta: "Qual é a linguagem de programação mais popular para criar sites web?",
        opcoes: [
            { texto: "JavaScript", correto: true },
            { texto: "Python", correto: false },
            { texto: "C++", correto: false },
            { texto: "Java", correto: false }
        ]
    }
];

let perguntaAtual = 0;
let pontos = 0;
let respostaSelecionada = false;

function iniciarQuiz() {
    perguntaAtual = 0;
    pontos = 0;
    respostaSelecionada = false;
    document.getElementById('quizContent').style.display = 'block';
    document.getElementById('resultado').style.display = 'none';
    mostrarPergunta();
}

function mostrarPergunta() {
    const pergunta = perguntas[perguntaAtual];
    const container = document.getElementById('quizContent');
    
    // Mostrar o número da pergunta
    document.getElementById('pergunta').textContent = `Pergunta ${perguntaAtual + 1} de ${perguntas.length}: ${pergunta.pergunta}`;
    
    // Mostrar as opções
    const opcoesDiv = document.getElementById('opcoes');
    opcoesDiv.innerHTML = '';
    
    pergunta.opcoes.forEach((opcao, index) => {
        const botao = document.createElement('button');
        botao.className = 'opcao';
        botao.textContent = opcao.texto;
        botao.onclick = () => selecionarResposta(index, opcao.correto);
        opcoesDiv.appendChild(botao);
    });
    
    // Resetar estado do botão Próxima
    respostaSelecionada = false;
    document.getElementById('proximo').style.display = 'none';
}

function selecionarResposta(index, eCorreto) {
    if (respostaSelecionada) return; // Impede múltiplas seleções
    
    respostaSelecionada = true;
    const opcoes = document.querySelectorAll('.opcao');
    const pergunta = perguntas[perguntaAtual];
    
    // Desabilitar todas as opções
    opcoes.forEach(opt => opt.classList.add('desabilitada'));
    
    // Mostrar qual está correta e qual está incorreta
    opcoes.forEach((opt, i) => {
        if (pergunta.opcoes[i].correto) {
            opt.classList.add('correto');
        } else if (i === index) {
            opt.classList.add('incorreto');
        }
    });
    
    // Contar ponto se acertou
    if (eCorreto) {
        pontos++;
    }
    
    // Mostrar botão de próxima
    document.getElementById('proximo').style.display = 'block';
}

function proximaPergunta() {
    perguntaAtual++;
    
    if (perguntaAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        finalizarQuiz();
    }
}

function finalizarQuiz() {
    document.getElementById('quizContent').style.display = 'none';
    document.getElementById('resultado').style.display = 'block';
    document.getElementById('pontuacao').textContent = pontos;
}

document.getElementById('proximo').addEventListener('click', proximaPergunta);
document.getElementById('reiniciar').addEventListener('click', iniciarQuiz);

// Iniciar o quiz ao carregar a página
window.addEventListener('DOMContentLoaded', iniciarQuiz);
