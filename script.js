const textElement = document.getElementById('text');
const optionButtonsElement = document.getElementById('option-buttons');

let state = {};

// Esta função exibe a cena atual
function startGame() {
    state = {};
    showNode(1);
}

// Esta função exibe a cena com base no ID
function showNode(nodeIndex) {
    const node = storyNodes.find(node => node.id === nodeIndex);
    textElement.innerText = node.text;

    // Limpa os botões anteriores
    while (optionButtonsElement.firstChild) {
        optionButtonsElement.removeChild(optionButtonsElement.firstChild);
    }

    // Cria novos botões para cada opção
    node.options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option.text;
        button.classList.add('btn');
        button.addEventListener('click', () => selectOption(option));
        optionButtonsElement.appendChild(button);
    });
}

// Lida com a seleção de uma opção
function selectOption(option) {
    const nextNodeId = option.next;
    // Se a opção tem um próximo nó, mostra ele. Senão, reinicia o jogo.
    if (nextNodeId <= 0) {
        return startGame();
    }
    showNode(nextNodeId);
}

// Os dados da sua história (Cenas do Jogo)
const storyNodes = [
    {
        id: 1,
        text: 'Você acorda em uma floresta escura. A luz do sol mal penetra as copas das árvores. Você vê dois caminhos à sua frente.',
        options: [
            {
                text: 'Pegar o caminho da esquerda',
                next: 2
            },
            {
                text: 'Pegar o caminho da direita',
                next: 3
            }
        ]
    },
    {
        id: 2,
        text: 'O caminho da esquerda leva a uma caverna úmida. Do interior, você ouve um som estranho. O que você faz?',
        options: [
            {
                text: 'Entrar na caverna',
                next: 4
            },
            {
                text: 'Voltar para o início',
                next: 1
            }
        ]
    },
    {
        id: 3,
        text: 'O caminho da direita o leva a um rio calmo. Você vê uma pequena canoa e um tronco de árvore flutuando.',
        options: [
            {
                text: 'Usar a canoa para atravessar',
                next: 5
            },
            {
                text: 'Atravessar o rio no tronco',
                next: 6
            }
        ]
    },
    {
        id: 4,
        text: 'Dentro da caverna, você encontra um baú de tesouro! Você venceu!',
        options: [
            {
                text: 'Jogar de novo',
                next: -1 // Um valor que indica o fim do jogo
            }
        ]
    },
    {
        id: 5,
        text: 'A canoa está furada e afunda. Você é levado pela correnteza e o jogo termina aqui.',
        options: [
            {
                text: 'Recomeçar',
                next: -1 // Um valor que indica o fim do jogo
            }
        ]
    },
    {
        id: 6,
        text: 'O tronco vira no meio do rio e você é comido por uma piranha. Você perdeu.',
        options: [
            {
                text: 'Tentar novamente',
                next: -1 // Um valor que indica o fim do jogo
            }
        ]
    }
];

startGame();