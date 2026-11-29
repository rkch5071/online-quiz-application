const questions = [
    {
        question: "Which language is used for web page structure?",
        answers: ["CSS", "HTML", "Python", "C++"],
        correct: 1
    },
    {
        question: "What does CSS stand for?",
        answers: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: 2
    },
    {
        question: "Which language adds interactivity to websites?",
        answers: ["HTML", "CSS", "JavaScript", "SQL"],
        correct: 2
    },
    {
        question: "Which company developed Java?",
        answers: ["Microsoft", "Sun Microsystems", "Google", "Apple"],
        correct: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        answers: ["//", "##", "<!--", "**"],
        correct: 0
    },
    {
        question: "Which tag creates a hyperlink in HTML?",
        answers: ["<p>", "<a>", "<h1>", "<img>"],
        correct: 1
    },
    {
        question: "Which one is a programming language?",
        answers: ["HTML", "CSS", "Python", "HTTP"],
        correct: 2
    },
    {
        question: "What is the full form of CPU?",
        answers: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        correct: 0
    },
    {
        question: "Which data structure follows FIFO?",
        answers: ["Stack", "Queue", "Tree", "Graph"],
        correct: 1
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        answers: ["int", "var", "define", "include"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    startScreen.classList.add("hide");
    resultScreen.classList.add("hide");
    quizScreen.classList.remove("hide");

    showQuestion();
}

function showQuestion() {
    clearInterval(timer);
    timeLeft = 30;

    document.getElementById("timer").textContent =
        "Time: " + timeLeft + "s";

    document.getElementById("question-number").textContent =
        "Question " + (currentQuestion + 1) +
        " / " + questions.length;

    const q = questions[currentQuestion];

    document.getElementById("question").textContent = q.question;

    const answerButtons =
        document.getElementById("answer-buttons");

    answerButtons.innerHTML = "";

    document.getElementById("next-btn").disabled = true;

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer-btn");
        button.onclick = () => selectAnswer(index);

        answerButtons.appendChild(button);
    });

    timer = setInterval(() => {
        timeLeft--;

        document.getElementById("timer").textContent =
            "Time: " + timeLeft + "s";

        if (timeLeft <= 0) {
            clearInterval(timer);
            selectAnswer(-1);
        }
    }, 1000);
}

function selectAnswer(selectedIndex) {
    clearInterval(timer);

    const q = questions[currentQuestion];
    const buttons =
        document.getElementById("answer-buttons").children;

    Array.from(buttons).forEach((button, index) => {
        button.disabled = true;

        if (index === q.correct) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && selectedIndex !== q.correct) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === q.correct) {
        score++;
    }

    document.getElementById("next-btn").disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timer);

    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");

    document.getElementById("score").textContent =
        "Your Score: " + score + " / " + questions.length;
}

function restartQuiz() {
    startQuiz();
}
