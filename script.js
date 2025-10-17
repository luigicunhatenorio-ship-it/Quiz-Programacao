// DARK MODE
const themeToggle = document.getElementById('themeToggle');

function getPreferredTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    return 'light';
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateToggleButton(theme);
    document.body.style.transition = 'all 0.5s ease';
}

function updateToggleButton(theme) {
    if (theme === 'light') {
        themeToggle.textContent = '🌙';
    } else {
        themeToggle.textContent = '☀️';
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
}

const preferredTheme = getPreferredTheme();
applyTheme(preferredTheme);
themeToggle.addEventListener('click', toggleTheme);

// QUIZ FUNCTIONALITY 
const questions = [
    {
        question: "Qual das opções abaixo é uma linguagem de programação?",
        answer: [
            { id: 1, text: "HTML", correct: false },
            { id: 2, text: "CSS", correct: false },
            { id: 3, text: "Python", correct: true },
            { id: 4, text: "SQL", correct: false },
        ]
    },
    {
        question: "Qual é a função principal do sistema operacional?",
        answer: [
            { id: 1, text: "Armazenar dados permanentemente", correct: false },
            { id: 2, text: "Controlar o hardware e gerenciar recursos", correct: true },
            { id: 3, text: "Executar apenas programas gráficos", correct: false },
            { id: 4, text: "Criar sites", correct: false },
        ]
    },
    {
        question: "O que significa a sigla 'HTTP'?",
        answer: [
            { id: 1, text: "Hyper Text Transfer Protocol", correct: true },
            { id: 2, text: "High Transfer Text Process", correct: false },
            { id: 3, text: "Hyperlink Tool Transmission Program", correct: false },
            { id: 4, text: "Host Transfer Technology Protocol", correct: false },
        ]
    },
    {
        question: "O que é um 'firewall'?",
        answer: [
             {id: 1, text:"Um tipo de vírus" , correct:false},
             {id: 2, text:"Um antivírus" , correct:false},
             {id: 3, text:"Um programa que bloqueia o acesso não autorizado à rede" , correct:true},
             {id: 4, text:"Um tipo de servidor" , correct:false},
        ]
    },
    {
        question: "Qual das opções é um sistema de gerenciamento de banco de dados (SGBD)?",
        answer: [
             {id: 1, text:"Linux" , correct:false},
             {id: 2, text:"MySQL" , correct:true},
             {id: 3, text:"Apache" , correct:false},
             {id: 4, text:"PHP" , correct:false},
        ]
    },
    {
        question: "Qual das alternativas representa um sistema operacional?",
        answer: [
             {id: 1, text:"Oracle" , correct:false},
             {id: 2, text:"Excel" , correct:false},
             {id: 3, text:"Windows" , correct:true},
             {id: 4, text:"Chrome" , correct:false},
        ]
    },
    {
        question: "Qual linguagem é mais usada para criar páginas da web dinâmicas?",
        answer: [
             {id: 1, text:"JavaScript" , correct:true},
             {id: 2, text:"C++" , correct:false},
             {id: 3, text:"Assembly" , correct:false},
             {id: 4, text:"Swift" , correct:false},
        ]
    },
    {
        question: "O que é 'computação em nuvem'?",
        answer: [
             {id: 1, text:"Uso de servidores locais" , correct:false},
             {id: 2, text:"Armazenamento e processamento de dados pela internet" , correct:true},
             {id: 3, text:"Um tipo de antivírus" , correct:false},
             {id: 4, text:"Um dispositivo físico de backup" , correct:false},
        ]
    },
    {
        question: "O que é um 'framework'?",
        answer: [
             {id: 1, text:"Um conjunto de ferramentas e estruturas para facilitar o desenvolvimento de software" , correct:true},
             {id: 2, text:"Um hardware de rede" , correct:false},
             {id: 3, text:"Um banco de dados" , correct:false},
             {id: 4, text:"Um tipo de vírus" , correct:false},
        ]
    },
    {
        question: "O que é um IP?",
        answer: [
             {id: 1, text:"Um tipo de antivírus" , correct:false},
             {id: 2, text:"Um endereço que identifica dispositivos em uma rede" , correct:true},
             {id: 3, text:"Um formato de arquivo" , correct:false},
             {id: 4, text:"Um servidor de e-mail" , correct:false},
        ]
    },
    {
        question: "Qual linguagem é usada para manipular bancos de dados relacionais?",
        answer: [
             {id: 1, text:"SQL" , correct:true},
             {id: 2, text:"CSS" , correct:false},
             {id: 3, text:"JSON" , correct:false},
             {id: 4, text:"HTML" , correct:false},
        ]
    },
    {
        question: "O que é um algoritmo?",
        answer: [
             {id: 1, text:"Um tipo de software antivírus" , correct:false},
             {id: 2, text:"Um conjunto de instruções para resolver um problema" , correct:true},
             {id: 3, text:"Um erro de sistema" , correct:false},
             {id: 4, text:"Um banco de dados" , correct:false},
        ]
    },
    {
        question: "O que significa 'back-end' no desenvolvimento web?",
        answer: [
             {id: 1, text:"Parte do site que o usuário vê" , correct:false},
             {id: 2, text:"Parte do sistema responsável pela lógica e acesso a dados" , correct:true},
             {id: 3, text:"Design e layout da interface" , correct:false},
             {id: 4, text:"O domínio de um site" , correct:false},
        ]
    },
    {
        question: "Qual dos seguintes é um sistema operacional baseado em código aberto?",
        answer: [
             {id: 1, text:"Windows" , correct:false},
             {id: 2, text:"macOS" , correct:false},
             {id: 3, text:"Linux" , correct:true},
             {id: 4, text:"iOS" , correct:false},
        ]
    },
    {
        question: "O que é 'inteligência artificial'?",
        answer: [
             {id: 1, text:"Um tipo de sistema de refrigeração para computadores" , correct:false},
             {id: 2, text:"A capacidade de sistemas simularem comportamentos humanos inteligentes" , correct:true},
             {id: 3, text:"Um programa de edição de vídeo" , correct:false},
             {id: 4, text:"Uma linguagem de marcação" , correct:false},
        ]
    }
];

// Seletores
const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");
const userNameInput = document.getElementById("user-name");
const quizContainer = document.getElementById("quiz-container");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answers-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;
let timer;
let userName = "";

// TELA INICIAL 
startBtn.addEventListener("click", () => {
    const name = userNameInput.value.trim();
    if (name === "") {
        alert("Por favor, digite seu nome para começar o quiz!");
        return;
    }
    userName = name;
    startScreen.style.display = "none";
    quizContainer.style.display = "block";
    startQuiz();
});

// QUIZ 
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.style.display = "none";
    showQuestion();
}

function resetState() {
    if (timer) clearTimeout(timer);
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = `${questionNo}. ${currentQuestion.question}`;
    
    currentQuestion.answer.forEach((answer) => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.dataset.id = answer.id;
        button.classList.add("btn");
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function selectAnswer(e) {
    const answer = questions[currentQuestionIndex].answer;
    const correctAnswer = answer.find((a) => a.correct);
    const selectedBtn = e.target;
    const isCorrect = parseInt(selectedBtn.dataset.id) === correctAnswer.id;
    
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
        const correctBtn = Array.from(answerButtons.children).find(btn =>
            parseInt(btn.dataset.id) === correctAnswer.id
        );
        if (correctBtn) correctBtn.classList.add("correct");
    }
    
    Array.from(answerButtons.children).forEach((btn) => btn.disabled = true);
    showProgressBar();
    
    timer = setTimeout(() => {
        handleNextbutton();
    }, 1500);
}
// BARRA DE PROGRESSO
function showProgressBar() {
    const existingBar = document.querySelector('.progress-bar');
    if (existingBar) existingBar.remove();

    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    const progressFill = document.createElement('div');
    progressFill.className = 'progress-fill';
    progressFill.style.width = '0%';
    progressBar.appendChild(progressFill);
    answerButtons.appendChild(progressBar);
    
    setTimeout(() => {
        progressFill.style.width = '100%';
        progressFill.style.transition = 'width 1.5s linear';
    }, 10);
}

function handleNextbutton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}
//PONTUAÇÃO
function showScore() {
    resetState();

    const percentual = ((score / questions.length) * 100).toFixed(1);

    let mensagem = "";
    if (percentual >= 80) {
        mensagem = "Excelente! Continue assim 👏";
    } else if (percentual >= 50) {
        mensagem = "Em desenvolvimento! Você está no caminho certo 💪";
    } else {
        mensagem = "Pratique mais! Você consegue melhorar 😉";
    }

    questionElement.innerHTML = `
        <h2>Quiz Concluído!</h2>
        <p>${userName ? `Parabéns, <strong>${userName}</strong>!` : ""}</p>
        <p>Você acertou ${score} de ${questions.length} perguntas.</p>
        <p>Aproveitamento: <strong>${percentual}%</strong></p>
        <p class="mensagem-desempenho">${mensagem}</p>
    `;

    nextButton.innerHTML = "Jogar de novo";
    nextButton.style.display = "block";

    const graficoBtn = document.createElement("button");
    graficoBtn.textContent = "📊 Ver gráfico de desempenho";
    graficoBtn.classList.add("btn-grafico");
    graficoBtn.onclick = exibirGrafico;
    questionElement.appendChild(graficoBtn);
}




nextButton.addEventListener("click", () => {
    if (currentQuestionIndex >= questions.length) {
        startQuiz();
    }
});

// grafico

function exibirGrafico() {
    console.log("🎯 Função exibirGrafico() chamada!");

    const graficoContainer = document.getElementById("graficoContainer");
    const canvas = document.getElementById("graficoPizza");

    if (!graficoContainer || !canvas) {
        console.error("❌ Elementos do gráfico não encontrados!");
        return;
    }

    graficoContainer.style.display = "block";
    graficoContainer.style.visibility = "visible";

    const ctx = canvas.getContext("2d");
    const acertos = score;
    const erros = questions.length - score;

    if (window.meuGrafico) {
        window.meuGrafico.destroy();
    }

    const isMobile = window.innerWidth <= 768;

    const rootStyle = getComputedStyle(document.documentElement);
    const textoCor = rootStyle.getPropertyValue('--text-primary').trim();

    const corAcerto = "#58cc02";
    const corErro = "#ef4444";

    // Criar o gráfico
    window.meuGrafico = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["✅ Acertos", "❌ Erros"],
            datasets: [{
                data: [acertos, erros],
                backgroundColor: [corAcerto, corErro],
                borderColor: "#ffffff",
                borderWidth: 3,
                hoverOffset: 15
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        color: textoCor,
                        font: {
                            size: isMobile ? 14 : 12,
                            weight: "bold"
                        },
                        padding: 15
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            const total = acertos + erros;
                            const percent = ((context.parsed / total) * 100).toFixed(1);
                            return `${context.label}: ${context.parsed} (${percent}%)`;
                        }
                    }
                }
            },
            animation: {
                animateScale: true,
                animateRotate: true
            },
            layout: {
                padding: 10
            }
        }
    });

    console.log("✅ Gráfico criado com sucesso!");
}
