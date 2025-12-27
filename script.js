const quizData = [
    {
        question: "Which language is used for web development?",
        options: ["Python", "HTML", "C", "Java"],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!-- -->", "**"],
        answer: 0
    },
    {
        question: "Which tag is used for CSS?",
        options: ["<css>", "<style>", "<script>", "<link>"],
        answer: 1
    },
     {
        question: "What does CSS stand for?",
        options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style System", "Colorful Style Sheets"],
        answer: 0
    }
];

let currentQuestion = 0;
let selectedAnswer = null;
let timer;
let timeLeft = 30;
let answered = false;
let userAnswers = [];
let reviewTimeLeft = 60;
let reviewTimer;

const homeContainer = document.getElementById("home-container");
const quizContainer = document.getElementById("quiz-container");
const reviewContainer = document.getElementById("review-container");
const scoreContainer = document.getElementById("score-container");

const questionEl = document.getElementById("question");
const options = document.getElementsByClassName("option");
const timerEl = document.getElementById("timer");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

const finalScoreEl = document.getElementById("final-score");
const reviewBtn = document.getElementById("reviewBtn");
const scoreRestartBtn = document.getElementById("scoreRestartBtn");
const scoreHomeBtn = document.getElementById("scoreHomeBtn");

const reviewTimerEl = document.getElementById("review-timer");
const reviewQuestionsEl = document.getElementById("review-questions");
const finishReviewBtn = document.getElementById("finishReviewBtn");
const backToScoreBtn = document.getElementById("backToScoreBtn");

function startQuiz() {
    homeContainer.style.display = "none";
    scoreContainer.style.display = "none";
    reviewContainer.style.display = "none";
    quizContainer.style.display = "block";
    resultEl.textContent = "";
    currentQuestion = 0;
    userAnswers = [];
    loadQuestion();
}

function goHome() {
    scoreContainer.style.display = "none";
    reviewContainer.style.display = "none";
    quizContainer.style.display = "none";
    homeContainer.style.display = "block";
    clearInterval(reviewTimer);
    clearInterval(timer);
    resultEl.textContent = "";
    finishReviewBtn.style.display = "none";
    scoreRestartBtn.style.display = "none";
    scoreHomeBtn.style.display = "none";
}

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 30;
    timerEl.textContent = `Time Left: ${timeLeft}s`;
    timer = setInterval(countdown, 1000);

    questionEl.textContent = quizData[currentQuestion].question;
    for (let i = 0; i < options.length; i++) {
        options[i].textContent = quizData[currentQuestion].options[i];
        options[i].classList.remove("selected");
        options[i].disabled = false;
    }
    selectedAnswer = null;
    answered = false;
    nextBtn.disabled = true;
    resultEl.textContent = "";
}

function selectOption(index) {
    if (answered) return;

    selectedAnswer = index;

    for (let i = 0; i < options.length; i++) {
        options[i].classList.remove("selected");
    }
    options[index].classList.add("selected");

    // No correct/wrong coloring during quiz

    answered = true;
    nextBtn.disabled = false;
}

function nextQuestion() {
    clearInterval(timer);

    userAnswers.push(selectedAnswer);

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    quizContainer.style.display = "none";
    scoreContainer.style.display = "block";
    reviewContainer.style.display = "none";
    resultEl.textContent = "";

    // Calculate score
    const score = userAnswers.reduce((acc, ans, i) => ans === quizData[i].answer ? acc + 1 : acc, 0);

    finalScoreEl.textContent = `You scored ${score} out of ${quizData.length}`;

    // Hide reviewBtn if no questions? (optional)
    reviewBtn.style.display = quizData.length > 0 ? "inline-block" : "none";

    // Hide restart and home buttons initially until review or restart clicked
    scoreRestartBtn.style.display = "inline-block";
    scoreHomeBtn.style.display = "inline-block";
}

function startReview() {
    scoreContainer.style.display = "none";
    reviewContainer.style.display = "block";
    finishReviewBtn.style.display = "none";
    backToScoreBtn.style.display = "inline-block";

    reviewTimeLeft = 60;
    reviewTimerEl.textContent = `Review Time Left: ${reviewTimeLeft}s`;

    reviewQuestionsEl.innerHTML = "";

    userAnswers.forEach((userAns, i) => {
        const q = quizData[i];
        const div = document.createElement("div");
        div.classList.add("review-question");

        const qTitle = document.createElement("h3");
        qTitle.textContent = `Q${i + 1}: ${q.question}`;
        div.appendChild(qTitle);

        q.options.forEach((opt, idx) => {
            const optDiv = document.createElement("div");
            optDiv.classList.add("review-option");

            if (idx === q.answer) {
                optDiv.classList.add("correct");
            }
            if (idx === userAns) {
                optDiv.classList.add("selected");
            }
            if (userAns !== q.answer && idx === userAns) {
                optDiv.classList.add("wrong");
            }

            optDiv.textContent = opt;
            div.appendChild(optDiv);
        });

        reviewQuestionsEl.appendChild(div);
    });

    reviewTimer = setInterval(reviewCountdown, 1000);

    // Hide restart/home buttons in review screen
    scoreRestartBtn.style.display = "none";
    scoreHomeBtn.style.display = "none";
}

function reviewCountdown() {
    reviewTimeLeft--;
    reviewTimerEl.textContent = `Review Time Left: ${reviewTimeLeft}s`;

    if (reviewTimeLeft <= 0) {
        clearInterval(reviewTimer);
        finishReviewBtn.style.display = "inline-block";
    }
}

function finishReview() {
    clearInterval(reviewTimer);

    reviewQuestionsEl.innerHTML = "";
    reviewTimerEl.textContent = "";
    finishReviewBtn.style.display = "none";
    backToScoreBtn.style.display = "none";

    // Show buttons after review
    scoreRestartBtn.style.display = "inline-block";
    scoreHomeBtn.style.display = "inline-block";
}

function backToScore() {
    clearInterval(reviewTimer);
    reviewContainer.style.display = "none";
    scoreContainer.style.display = "block";

    finishReviewBtn.style.display = "none";
    backToScoreBtn.style.display = "none";

    scoreRestartBtn.style.display = "inline-block";
    scoreHomeBtn.style.display = "inline-block";
}

function restartQuiz() {
    scoreContainer.style.display = "none";
    reviewContainer.style.display = "none";
    resultEl.textContent = "";
    currentQuestion = 0;
    userAnswers = [];
    startQuiz();
}

function countdown() {
    timeLeft--;
    timerEl.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft <= 0) {
        clearInterval(timer);
        if (!answered) {
            for(let i=0; i<options.length; i++) {
                options[i].disabled = true;
            }
            // Don't show correct answer during quiz
            resultEl.textContent = "Time's up!";
            resultEl.style.color = "orange";
            answered = true;
            nextBtn.disabled = false;
        }
    }
}
