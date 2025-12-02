const perguntas = [
    {
        texto: "1)Quem foi o inventor da linha Air Max",
        opcoes: ["Tinker Hatfield", "Phil Knight", "Sergio Lozano", "Christian Tresser"],
        correta: 1
    },
    {
        texto: "2)Em que ano o Nike Air Max 1 foi lançado",
        opcoes: ["1997", "1987", "1995", "1985"],
        correta: 2
    },
    {
        texto: "3)Qual foi a principal inspiração para o design do Nike Air Max 95",
        opcoes: ["Os veículos off-road e pneus de caminhão", "O formato de uma nuvem em movimento", "A anatomia humana", "As ferramentas e maquinário de uma oficina industrial",],
        correta: 3
    },
    {
        texto: "4)O design futurista e as linhas onduladas do Nike Air Max 97,foram inspirados em quê?",
        opcoes: ["As ondas sonoras de uma rádio", "O trem-bala japonês", "O carro esportivo italiano Ferrari Testarossa", "As montanhas nevadas dos Alpes Suíços",],
        correta: 2
    },
    {
        texto: "5)Qual é o detalhe de design mais icônico e distintivo introduzido no Nike Air Max 90",
        opcoes: ["A parte superior toda em couro", "O sistema de amarraçã  Air Huarache-style", "O painel cassete", "O uso de amortecimento Air visível em 360 graus",],
        correta: 3
    },

]

let indice = 0;
let pontos = 0

function mostrarPergunta() {
    const perguntaAtual = perguntas[indice];
    document.getElementById('texto-pergunta').textContent = perguntaAtual.texto;
    document.getElementById('texto-op0').textContent = " " + perguntaAtual.opcoes[0];
    document.getElementById('texto-op1').textContent = " " + perguntaAtual.opcoes[1];
    document.getElementById('texto-op2').textContent = " " + perguntaAtual.opcoes[2];
    document.getElementById('texto-op3').textContent = " " + perguntaAtual.opcoes[3];

    document.getElementById('progresso').textContent = "Pergunta " + (indice + 1) + " de " + perguntas.length;

    const radios = document.querySelectorAll('input[name="opcao"]');

    radios.forEach(function(r) {
        r.checked = false;
    });

    document.getElementById('aviso').textContent = "";
}

function iniciarQuiz() {
    document.getElementById('tela-inicial').classList.remove('ativa');
    document.getElementById('tela-quiz').classList.add('ativa');
    indice = 0;
    pontos = 0;
    mostrarPergunta();
}