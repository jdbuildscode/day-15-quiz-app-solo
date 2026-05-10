// ARRAYS — lists of questions
let questions = [
  { que: "What is the capital of France?", options: ["Paris", "London", "Berlin", "Madrid"], 
    answer: "Paris" },
  { que: "What is the capital of India ?", options: ["New Delhi", "Mumbai", "Kolkata", "Chennai"], 
    answer: "New Delhi" },
  { que: "What is the capital of Germany?", options: ["Berlin", "Munich", "Hamburg", "Cologne"], 
    answer: "Berlin" },
  { que: "What is the capital of burkina Faso?", options: ["Ouagadougou", "Accra", "Lagos", "Nairobi"], 
    answer: "Ouagadougou" },
  { que: "What is the capital of Canada?", options: ["Toronto", "Vancouver", "Ottawa", "Montreal"], 
    answer: "Ottawa" }
]

// VARIABLES
let currentQuestion = 0
let score = 0

// Get elements from HTML
let questionNumber = document.getElementById("question-number")
let questionText = document.getElementById("question-text")
let optionButtons = document.querySelectorAll(".option-btn")
let nextBtn = document.getElementById("next-btn")
let quizBox = document.querySelector(".quiz-box")
let scoreBox = document.querySelector(".score-box")
let finalScore = document.getElementById("final-score")
let restartBtn = document.getElementById("restart-btn")

// Step 2 - Show current question
function loadQuestion() {
  let q = questions[currentQuestion]
  
  questionNumber.innerHTML = "Question " + (currentQuestion + 1) + " of " + questions.length
  questionText.innerHTML = q.que
  
  optionButtons.forEach(function(btn, index) {
    btn.innerHTML = q.options[index]
    btn.className = "option-btn"
     btn.disabled = false  // ← ADD THIS
  })
}

// Load first question when page opens
loadQuestion()

// Step 3 - Handle answer selection
optionButtons.forEach(function(btn) {
  btn.addEventListener("click", function() {
    let selectedAnswer = btn.innerHTML
    let correctAnswer = questions[currentQuestion].answer

    if (selectedAnswer === correctAnswer) {
      btn.classList.add("correct")
      score++
    } else {
      btn.classList.add("wrong")
      // show correct answer in green
      optionButtons.forEach(function(b) {
        if (b.innerHTML === correctAnswer) {
          b.classList.add("correct")
        }
      })
    }

    // Disable all buttons after answer
    optionButtons.forEach(function(b) {
      b.disabled = true
    })
  })
})

// Step 4 - Next button
nextBtn.addEventListener("click", function() {
  currentQuestion++

  if (currentQuestion < questions.length) {
    loadQuestion()
  } else {
    // Show score screen
    quizBox.classList.add("hidden")
    scoreBox.classList.remove("hidden")
    finalScore.innerHTML = "You scored " + score + " out of " + questions.length
  }
})

// Step 5 - Restart button
restartBtn.addEventListener("click", function() {
  currentQuestion = 0
  score = 0
  quizBox.classList.remove("hidden")
  scoreBox.classList.add("hidden")
  loadQuestion()
})