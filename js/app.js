import { questions } from "./questions.js";

let currentQuestionIndex = 0;

let score = 0;

function renderQuestion() {
      const question = questions[currentQuestionIndex];

      const questionElement = document.getElementById("question"); // selected the question id 
      questionElement.textContent = question.question;

      const progress = document.getElementById("progress");
      progress.textContent = `Question ${currentQuestionIndex + 1}  of ${questions.length}`;

      // started working on option 

      const options = question.options;  // from our questions.js

      const optionContainer = document.getElementById("options"); // getting option from dom

      // to clear any previous button 
      optionContainer.replaceChildren();


      for (let i = 0; i < options.length; i++) {
            const button = document.createElement("button");

            button.classList.add("option-btn");

            button.textContent = options[i];

            button.addEventListener("click", () => {
                  const isCorrect = checkAnswer(i);

                  // update the score :- iscorrect contains true or false . if true score gets updated
                  if (isCorrect) {
                        score++;
                  }

                  const correctButton = optionContainer.children[question.correctAnswer];


                  // added classList to change the color of the buttons through css in css file.

                  if (isCorrect) {
                        button.classList.add("correct");
                  } else {
                        button.classList.add("wrong");

                        correctButton.classList.add("correct");
                  }

                  // to disable all the buttons once user click the button
                  for (let childButton of optionContainer.children) {
                        childButton.disabled = true;
                  }

                  // to delay the call of next question by 1 sec

                  setTimeout(() => {
                        nextQuestion();
                  }, 1000);


            });

            optionContainer.appendChild(button);
      }

}


const welcomeScreen = document.getElementById("welcome-screen");

const quizScreen = document.getElementById("quiz-screen");

const startButton = document.getElementById("start-btn");

const resultScreen = document.getElementById("result-screen");

startButton.addEventListener("click", () => {
      welcomeScreen.hidden = true; // hide out the welcome screen after the start btn clicked
      quizScreen.hidden = false;  // quiz - screen start to show up 
      renderQuestion();
})

// to check answer of the project 


// Function to handle the answer verification logic
function checkAnswer(selectedOptionIndex) {
      const question = questions[currentQuestionIndex];

      return question.correctAnswer === selectedOptionIndex;
}


/// next question design it will take care how our program will introduce to next question \


function nextQuestion() {
      currentQuestionIndex++;
      if (currentQuestionIndex < questions.length) { // check if there is more question.
            renderQuestion();
      }
      else {
            showResultScreen();
      }
}

// to show result creating the function show result screen.

const totalQuestions = questions.length;

// to calculate the percentage 
function calculatePercentage(score, totalQuestions) {
      const percentage = Math.round((score / totalQuestions) * 100);
      return percentage;
}


// to calculate the status 


function calculateStatus(percentage) {
      if (percentage >= 75) {
            return "PASS";
      }
      else {
            return "FAIL";
      }
}

function showResultScreen() {
      quizScreen.hidden = true;
      resultScreen.hidden = false;

      const percentage = calculatePercentage(score, totalQuestions);

      const finalStatus = calculateStatus(percentage);

      const finalScoreElement = document.getElementById("final-score");
      const percentageElement = document.getElementById("percentage");
      const statusElement = document.getElementById("status");



      finalScoreElement.textContent = `${score} out of ${totalQuestions}`;

      percentageElement.textContent = `${percentage}%`;

      statusElement.textContent = finalStatus;

      statusElement.classList.remove("pass", "fail");
      
      if (finalStatus === "PASS") {
            statusElement.classList.add("pass");
      } else {
            statusElement.classList.add("fail");
      }
}


// restart function 

const restartButton = document.getElementById("restart-btn");

restartButton.addEventListener("click", () => {
      score = 0;
      currentQuestionIndex = 0;
      resultScreen.hidden = true;
      // welcomeScreen.hidden = false;
      quizScreen.hidden = false;
      renderQuestion();
});