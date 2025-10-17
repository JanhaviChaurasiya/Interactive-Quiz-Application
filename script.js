const questions = [
    {
        question: "Which HTML tag is used to define the largest heading?",
        options: ["A. <h1>", "B. <heading>", "C. <h6>", "D. <head>"],
        answer: "A. <h1>"
    },
    {
        question: "Which CSS property controls the size of text?",
        options: ["A. font-size", "B. text-style", "C. size", "D. font-weight"],
        answer: "A. font-size"
    },
    {
        question: "Which keyword is used to declare a variable i Javascript?",
        options: ["A. var", "B. let", "C. const", "D. All of the above"],
        answer: "D. All of the above"
    },
    {
        question:"Which of the following is NOT a frontend technology?",
        options:["A. HTML", "B. CSS", "c. Javascript", "D. Python"],
        answer:"D. Python"
    }
];

let currentQuestionIndex = 0;
let score = 0;

const startBtn = document.getElementById('start-btn');
const quizContent = document.getElementById('quiz-content');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const answerEl = document.getElementById('answer');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;
    optionsEl.innerHTML = '';
    answerEl.textContent = '';

    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => checkAnswer(option, button));
        optionsEl.appendChild(button);
    });
}

function checkAnswer(selectedOption, clickedButton) {
    const correctAnswer = questions[currentQuestionIndex].answer;

    // Disable all buttons after one answer
    Array.from(optionsEl.children).forEach(btn => btn.disabled = true);

    if (selectedOption === correctAnswer) {
        score++;
        answerEl.textContent = "✅ Correct!";
        answerEl.style.color = 'green';
        clickedButton.style.backgroundColor = '#28a745';
    } else {
        answerEl.textContent = `❌ Incorrect! Correct Answer: ${correctAnswer}`;
        answerEl.style.color = 'red';
        clickedButton.style.backgroundColor = '#dc3545';
    }
}

startBtn.addEventListener('click', () => {
    startBtn.style.display = 'none';
    quizContent.style.display = 'block';
    loadQuestion();
});

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showFinalScore();
    }
});

function showFinalScore() {
    questionEl.textContent = "Quiz Completed!";
    optionsEl.innerHTML = '';
    answerEl.innerHTML = `Your Total Score: <strong>${score} / ${questions.length}</strong>`;
    nextBtn.style.display = 'none';
    restartBtn.style.display = 'inline-block';
}

restartBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    nextBtn.style.display = 'inline-block';
    restartBtn.style.display = 'none';
    loadQuestion();
});

// Initial load
loadQuestion();
