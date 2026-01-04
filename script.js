const questions = [
  {
    question: "What does HTML stand for?",
    answers: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Mark Language", "None"],
    correct: 0
  },
  {
    question: "Which language is used for styling?",
    answers: ["HTML", "Python", "CSS", "Java"],
    correct: 2
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answerButtons = document.querySelectorAll(".btn");
const resultEl = document.getElementById("result");
const nextBtn = document.getElementById("next");

loadQuestion();

function loadQuestion() {
  resultEl.innerText = "";
  questionEl.innerText = questions[currentQuestion].question;

  answerButtons.forEach((btn, index) => {
    btn.innerText = questions[currentQuestion].answers[index];
    btn.onclick = () => checkAnswer(index);
  });
}

function checkAnswer(selected) {
  if (selected === questions[currentQuestion].correct) {
    resultEl.innerText = "Correct ✅";
    score++;
  } else {
    resultEl.innerText = "Wrong ❌";
  }
}

nextBtn.onclick = () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    questionEl.innerText = "Quiz Finished!";
    document.getElementById("answers").style.display = "none";
    resultEl.innerText = "Score: " + score + "/" + questions.length;
    nextBtn.style.display = "none";
  }
};
