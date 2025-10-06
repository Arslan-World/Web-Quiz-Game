const startscreen = document.getElementById("start-screen");
const quizscreen = document.getElementById("quiz-screen");
const resultscreen = document.getElementById("result-screen");
const startbtn = document.getElementById("start-btn");
const quiztext = document.getElementById("question-text");
const currentquestion = document.getElementById("current");
const totalquestion = document.getElementById("total");
const Score = document.getElementById("Score");
const answer_container = document.getElementById("answer-container");
const finalScore = document.getElementById("final-score");
const maxscore = document.getElementById("max-score");
const resultmassage = document.getElementById("result-massage");
const restartbtn = document.getElementById("restart-btn");
const progressbar = document.getElementById("progress");



const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ]
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ]
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ]
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ]
  }
];

let currentquestionindex = 0;
let score = 0;
let answerdisabled = false;

totalquestion.innerText = quizQuestions.length;
maxscore.innerText = quizQuestions.length;


startbtn.addEventListener('click', startquiz);
restartbtn.addEventListener('click', quizrestart)



function startquiz(){
    currentquestionindex = 0;
    score = 0;
    Score.innerText = score;

    startscreen.classList.remove("active");
    quizscreen.classList.add("active");

    showquestion();

}

function showquestion(){
    answerdisabled = false;
    const currentquestionquiz = quizQuestions[currentquestionindex];
    currentquestion.innerText = currentquestionindex + 1;
    const progresspersent = (currentquestionindex / quizQuestions.length)*100;
    progressbar.style.width = progresspersent + "%";

    quiztext.innerText = currentquestionquiz.question;

    answer_container.innerHTML = "";

    currentquestionquiz.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.dataset.true = answer.correct;

        button.addEventListener("click",selectanswer);

        answer_container.appendChild(button);
    });
}

function selectanswer(event){
    if(answerdisabled) return;

    answerdisabled = true;

    const selectbutton = event.target;
    const isCorrect = selectbutton.dataset.true === "true";

    Array.from(answer_container.children).forEach((button) => {
        if(button.dataset.true === "true"){
            button.classList.add("correct");
        }else if(button === selectbutton){
            button.classList.add("incorrect");
        }
    });

    if(isCorrect){
        score++;
        Score.innerText = score;
    }

    setTimeout(() => {
        currentquestionindex++;

        if(currentquestionindex < quizQuestions.length){
            showquestion();
        }else{

            showresult();
        }
    },1000)
}



function showresult(){
    quizscreen.classList.remove("active");
    resultscreen.classList.add("active");

    finalScore.innerText = score;
    const percentage = (score / quizQuestions.length) * 100;

    if (percentage === 100) {
        resultmassage.textContent = "Perfect! You're a genius!";
    } else if (percentage >= 80) {
        resultmassage.textContent = "Great job! You know your stuff!";
    } else if (percentage >= 60) {
        resultmassage.textContent = "Good effort! Keep learning!";
    } else if (percentage >= 40) {
        resultmassage.textContent = "Not bad! Try again to improve!";
    } else {
        resultmassage.textContent = "Keep studying! You'll get better!";
    }
}


function quizrestart(){
    resultscreen.classList.remove("active");
    startscreen.classList.add("active");
}
