let currentQuestion = 0;
let score = 0;

let questionElement = document.getElementById("question");
let optionsElement = document.getElementById("options");
let scoreElement = document.getElementById("score");

function showQuestion() {
    let q = questions[currentQuestion];

    questionElement.innerText = q.question;
    optionsElement.innerHTML = "";

    q.options.forEach(function(option) {
        let button = document.createElement("button");
        button.innerText = option;

        button.onclick = function() {
            if (option === q.answer) {
                score++;
                scoreElement.innerText = "Score: " + score;
            }
        };

        optionsElement.appendChild(button);
    });
}

showQuestion();
