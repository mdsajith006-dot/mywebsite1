const quizData = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: 2
    },
    {
        question: "Which language runs in a browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: 3
    },
    {
        question: "HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "None"
        ],
        answer: 0
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: 1
    },
    {
        question: "Who is the Father of Computers?",
        options: ["Charles Babbage", "Alan Turing", "Bill Gates", "Steve Jobs"],
        answer: 0
    },
    {
        question: "Which is the largest ocean?",
        options: ["Indian", "Atlantic", "Arctic", "Pacific"],
        answer: 3
    }
];

let currentQuestion = 0;
let score = 0;
let answered = Array(quizData.length).fill(false);

const questionEl = document.getElementById("question");
const options = document.querySelectorAll(".option");
const scoreEl = document.getElementById("score");
const optionsList = document.getElementById("optionsList");

function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.textContent = q.question;

    options.forEach((btn, index) => {
        btn.textContent = q.options[index];
        btn.disabled = answered[currentQuestion];
    });

    scoreEl.textContent = `Score: ${score}`;
}

function checkAnswer(selected) {
    if (!answered[currentQuestion]) {
        if (selected === quizData[currentQuestion].answer) {
            score++;
        }
        answered[currentQuestion] = true;
    }
    loadQuestion();
}

function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        finishQuiz();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function finishQuiz() {
    questionEl.textContent = "🎉 Quiz Finished!";
    optionsList.style.display = "none";
    scoreEl.textContent = `Final Score: ${score}/${quizData.length}`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    answered.fill(false);
    optionsList.style.display = "block";
    loadQuestion();
}

loadQuestion();
