const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options");
const feedback = document.getElementById("feedback");
const actions = document.getElementById("actions");
const nextButton = document.getElementById("next-button");
const questionNumber = document.getElementById("question-number");
const progress = document.getElementById("progress");

const letters = ["A", "B", "C", "D"];
let remainingQuestions = [];
let currentQuestion = null;
let answered = false;
let completedCount = 0;

function refillQuestionQueue() {
  // Fisher–Yates 洗牌：每轮随机排列，且本轮不会重复抽到同一道题。
  remainingQuestions = questionBank.map((_, index) => index);
  for (let i = remainingQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [remainingQuestions[i], remainingQuestions[j]] = [remainingQuestions[j], remainingQuestions[i]];
  }
}

function loadNextQuestion() {
  if (!Array.isArray(questionBank) || questionBank.length === 0) {
    questionText.textContent = "题库暂时没有题目，请先在 questions.js 中添加题目。";
    optionsContainer.innerHTML = "";
    progress.textContent = "0 道题";
    return;
  }

  if (remainingQuestions.length === 0) refillQuestionQueue();
  const questionIndex = remainingQuestions.pop();
  currentQuestion = questionBank[questionIndex];
  answered = false;

  questionNumber.textContent = `QUESTION ${String(completedCount + 1).padStart(2, "0")}`;
  progress.textContent = `本轮已完成 ${completedCount % questionBank.length} / ${questionBank.length} 题`;
  questionText.textContent = currentQuestion.question;
  feedback.textContent = "";
  actions.hidden = true;
  optionsContainer.innerHTML = "";

  currentQuestion.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.innerHTML = `<span class="option-letter">${letters[index]}</span><span></span>`;
    button.querySelector("span:last-child").textContent = optionText;
    button.addEventListener("click", () => selectAnswer(index));
    optionsContainer.appendChild(button);
  });
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const optionButtons = [...optionsContainer.querySelectorAll(".option")];
  optionButtons.forEach((button, index) => {
    button.disabled = true;
    if (index === currentQuestion.answer) button.classList.add("correct");
    if (index === selectedIndex && selectedIndex !== currentQuestion.answer) {
      button.classList.add("wrong");
    }
  });

  const isCorrect = selectedIndex === currentQuestion.answer;
  const correctLetter = letters[currentQuestion.answer];
  const explanation = currentQuestion.explanation ? ` ${currentQuestion.explanation}` : "";

  if (isCorrect) {
    feedback.innerHTML = `<span class="correct-text">回答正确！</span>${explanation}`;
  } else {
    feedback.innerHTML = `<span class="wrong-text">回答错误。</span> 正确答案：<span class="correct-text">${correctLetter}. ${escapeHtml(currentQuestion.options[currentQuestion.answer])}</span>${explanation}`;
  }

  completedCount += 1;
  progress.textContent = `已完成 ${completedCount} 题`;
  actions.hidden = false;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

nextButton.addEventListener("click", loadNextQuestion);

// 页面打开后立即载入第一题。
loadNextQuestion();
