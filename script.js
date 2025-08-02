/* Dom Element */
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton= document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const resetButton = document.getElementById("reset-btn");
const progressBar = document.getElementById("progress");

const quizQuestions =[
    {
    question : "What is the Capital Of Southafrica?",
    answers:[
        {text : "Lexumburg",correct :false},
        {text : "bloemfontein",correct :false},
        {text : "capetown",correct :true},
        {text : "pretoria",correct :false}
    ],
},
{
    question: "Which is the largest ocean in the world?",
    answers:[
         {text : "Atlantic Ocean",correct :false},
        {text : "Indian Ocean",correct :false},
        {text : "Arctic ocean",correct :false},
        {text : "pacific Ocean",correct :true}
    ],
},
{
    question: "How many continents are there on Earth?",
    answers:[
         {text : "Seven",correct :true},
        {text : " Eight",correct :false},
        {text : "Six",correct :false},
        {text : "Five",correct :false}
    ],
},
{
    question: "What is the chemical symbol for gold?",
    answers:[
         {text : "Au",correct :false},
        {text : "Ag",correct :true},
        {text : "Fe",correct :false},
        {text : "Gd",correct :false}
    ],
},
{
    question: "Which planet is known as the “Red Planet”?",
    answers:[
         {text : "Venus",correct :false},
        {text : "Saturn",correct :false},
        {text : "Jupiter",correct :false},
        {text : "Mars",correct :true}
    ],
}
];
//state quiz vars
let currentQuestionIndex = 0;
let score = 0;
let answerDisable = false;

totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;


startButton.addEventListener("click", startQuiz);
resetButton.addEventListener("click", resetQuiz);

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = score;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}

function showQuestion(){
    answerDisable = false;
    const currentQuestion = quizQuestions[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    
    const progressPercent = (currentQuestionIndex/quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question;
    
    // todo: explain in a second
    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer =>{
        const button =  document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.dataset.correct = answer.correct;

        button.addEventListener("click",selectAnswer);
        answersContainer.appendChild(button);

    });
}
function selectAnswer(event){
    if(answerDisable) return;
    answerDisable = true;

    const selectedButton =  event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    Array.from(answersContainer.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }else{
            button.classList.add("incorrect");
        }

    }); 

    if(isCorrect){
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() =>{
        currentQuestionIndex++;

        if(currentQuestionIndex < quizQuestions.length){
            showQuestion();
        }
        else{
            showResults();
        }

    },100); 

}

 function showResults(){
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    finalScoreSpan.textContent = score;
    
    const percentage = (score/quizQuestions.length) * 100;
    if(percentage === 100){
        resultMessage.textContent = "Perfect You Are Genius";
    }else if(percentage >= 80){
        resultMessage.textContent = "Great job! You Know you stuff!";
    }else if(percentage >= 60){
        resultMessage.textContent = "Great effort! keep learning!";
    }else if(percentage >= 40){
        resultMessage.textContent = "Not Bad ! try again to improve!";
    }else {
        resultMessage.textContent = "Keep Studying! You'll get better";
    }
}

function resetQuiz(){
    resultScreen.classList.remove("active");
    startQuiz();
}
