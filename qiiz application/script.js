const quizData = [
  {
    question: "Which HTML tag is used to include JavaScript code?",
    options: ["<js>", "<javascript>", "<script>", "<code>"],
    answer: "<script>"
  },
  {
    question: "Which keyword declares a constant in JavaScript?",
    options: ["let", "var", "const", "define"],
    answer: "const"
  },
  {
    question: "What does DOM stand for?",
    options: [
      "Document Object Model",
      "Data Object Management",
      "Desktop Object Machine",
      "Digital Ordinance Model"
    ],
    answer: "Document Object Model"
  },
  {
    question: "Which operator is used to compare both value and type?",
    options: ["==", "=", "===", "!="],
    answer: "==="
  },
  {
    question: "Which function converts JSON string to an object?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.toObject()"],
    answer: "JSON.parse()"
  }
];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

let currentQuestion = 0;
let score = 0;

function showQuestion() {
  resetState();
  const currentQuiz = quizData[currentQuestion];
  questionEl.textContent = `${currentQuestion + 1}. ${currentQuiz.question}`;

  currentQuiz.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.addEventListener("click", () => selectAnswer(button, currentQuiz.answer));
    optionsEl.appendChild(button);
  });
}

function selectAnswer(button, correctAnswer) {
  const allButtons = optionsEl.querySelectorAll("button");
  allButtons.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correctAnswer) btn.classList.add("correct");
  });

  if (button.textContent === correctAnswer) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
  }

  nextBtn.style.display = "block";
}

function resetState() {
  nextBtn.style.display = "none";
  optionsEl.innerHTML = "";
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  resetState();
  questionEl.textContent = "🎉 Quiz Completed!";
  scoreEl.textContent = `Your Score: ${score} / ${quizData.length}`;
  nextBtn.textContent = "Restart";
  nextBtn.style.display = "block";
  nextBtn.onclick = restartQuiz;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  nextBtn.textContent = "Next";
  scoreEl.textContent = "";
  showQuestion();
}

showQuestion();
