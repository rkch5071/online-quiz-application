let questions = [
    {
        question: "What is HTML?",
        options: [
            "Programming Language",
            "Markup Language",
            "Database",
            "Operating System"
        ],
        answer: "Markup Language"
    },
    {
        question: "Which language is used for styling?",
        options: [
            "HTML",
            "CSS",
            "C++",
            "Python"
        ],
        answer: "CSS"
    },
    {
        question: "Which language adds interactivity to websites?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        answer: "JavaScript"
    }
];

let currentQuestion = 0;
let score = 0;

let questionElement = document.getElementById("question");
let optionsElement = document.getElementById("options");
let scoreElement = document.getElementById("score");
let nextButton = document.getElementById("next-btn");

let feedbackElement = document.createElement("p");
optionsElement.after(feedbackElement);

function showQuestion() {
    let q = questions[currentQuestion];

    questionElement.innerText = q.question;
    optionsElement.innerHTML = "";
    feedbackElement.innerText = "";

    nextButton.disabled = true;
    nextButton.innerText =
        currentQuestion === questions.length - 1
        ? "See Result"
        : "Next Question";

    q.options.forEach(function(option) {
        let button = document.createElement("button");
        button.innerText = option;

        button.onclick = function() {
            if (nextButton.disabled === false) return;

            if (option === q.answer) {
                score++;
                feedbackElement.innerText = "Correct Answer!";
            } else {
                feedbackElement.innerText =
                    "Incorrect! Correct answer: " + q.answer;
            }

            scoreElement.innerText = "Score: " + score;

            let allButtons = optionsElement.querySelectorAll("button");

            allButtons.forEach(function(btn) {
                btn.disabled = true;
            });

            nextButton.disabled = false;
        };

        optionsElement.appendChild(button);
    });
}

function showResult() {
    questionElement.innerText = "Quiz Completed!";
    optionsElement.innerHTML = "";
    feedbackElement.innerText =
        "Your final score is " + score + " out of " + questions.length;

    nextButton.style.display = "none";

    let restartButton = document.createElement("button");
    restartButton.innerText = "Restart Quiz";

    restartButton.onclick = function() {
        currentQuestion = 0;
        score = 0;

        scoreElement.innerText = "Score: 0";
        nextButton.style.display = "inline-block";

        restartButton.remove();
        showQuestion();
    };

    optionsElement.appendChild(restartButton);
}

nextButton.onclick = function() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
};

showQuestion();
