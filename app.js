const questionText = document.getElementById("question-text");
const questionType = document.getElementById("question-type");
const optionsContainer = document.getElementById("options");
const feedback = document.getElementById("feedback");
const actions = document.getElementById("actions");
const submitButton = document.getElementById("submit-button");
const nextButton = document.getElementById("next-button");
const questionNumber = document.getElementById("question-number");
const progress = document.getElementById("progress");

const letters = ["A", "B", "C", "D", "E"];
let remainingQuestions = [];
let currentQuestion = null;
let answered = false;
let selectedAnswers = new Set();
let completedCount = 0;

// 两个独立题库合并成同一抽题队列；每轮所有题目各出现一次，再重新洗牌。
const allQuestions = [
  ...(Array.isArray(questionBank) ? questionBank.map((question, index) => ({ ...question, type: "single", bankIndex: index })) : []),
  ...(Array.isArray(multipleQuestionBank) ? multipleQuestionBank.map((question, index) => ({ ...question, type: "multiple", bankIndex: index })) : []),
  ...(Array.isArray(trueFalseQuestionBank) ? trueFalseQuestionBank.map((question, index) => ({ ...question, type: "truefalse", bankIndex: index })) : [])
];

function refillQuestionQueue() {
  remainingQuestions = allQuestions.map((_, index) => index);
  for (let i = remainingQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [remainingQuestions[i], remainingQuestions[j]] = [remainingQuestions[j], remainingQuestions[i]];
  }
}

function loadNextQuestion() {
  if (allQuestions.length === 0) {
    questionText.textContent = "题库暂时没有题目，请检查题库文件是否正确加载。";
    optionsContainer.innerHTML = "";
    progress.textContent = "0 道题";
    return;
  }

  if (remainingQuestions.length === 0) refillQuestionQueue();
  currentQuestion = allQuestions[remainingQuestions.pop()];
  answered = false;
  selectedAnswers = new Set();

  questionNumber.textContent = `QUESTION ${String(completedCount + 1).padStart(2, "0")}`;
  progress.textContent = `本轮已完成 ${completedCount % allQuestions.length} / ${allQuestions.length} 题`;
  questionType.textContent = currentQuestion.type === "multiple" ? "多选题" : currentQuestion.type === "truefalse" ? "判断题" : "单选题";
  questionText.textContent = currentQuestion.question;
  feedback.textContent = "";
  actions.hidden = true;
  submitButton.hidden = true;
  nextButton.hidden = true;
  optionsContainer.innerHTML = "";

  const displayedOptions = currentQuestion.type === "truefalse" ? ["对", "错"] : currentQuestion.options;
  displayedOptions.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.setAttribute("aria-pressed", "false");
    const optionMarker = currentQuestion.type === "truefalse" ? (index === 0 ? "✔" : "✘") : letters[index];
    button.innerHTML = `<span class="option-letter">${optionMarker}</span><span class="option-text"></span>`;
    button.querySelector(".option-text").textContent = optionText;
    button.addEventListener("click", () => {
      if (currentQuestion.type === "single" || currentQuestion.type === "truefalse") selectSingleAnswer(index);
      else toggleMultipleAnswer(index, button);
    });
    optionsContainer.appendChild(button);
  });

  if (currentQuestion.type === "multiple") {
    feedback.textContent = "请选择所有正确选项，再点击提交答案。";
  }
}

function selectSingleAnswer(selectedIndex) {
  if (answered) return;
  answered = true;
  const correctIndex = currentQuestion.type === "truefalse"
    ? (currentQuestion.answer ? 0 : 1)
    : currentQuestion.answer;
  const displayedOptions = currentQuestion.type === "truefalse" ? ["对", "错"] : currentQuestion.options;
  const optionButtons = [...optionsContainer.querySelectorAll(".option")];
  optionButtons.forEach((button, index) => {
    button.disabled = true;
    if (index === correctIndex) button.classList.add("correct");
    if (index === selectedIndex && selectedIndex !== correctIndex) button.classList.add("wrong");
  });

  const isCorrect = selectedIndex === correctIndex;
  const correctLabel = currentQuestion.type === "truefalse"
    ? displayedOptions[correctIndex]
    : `${letters[correctIndex]}. ${displayedOptions[correctIndex]}`;
  const explanation = currentQuestion.explanation ? ` ${currentQuestion.explanation}` : "";
  if (isCorrect) {
    feedback.innerHTML = `<span class="correct-text">回答正确！</span>${escapeHtml(explanation)}`;
  } else {
    feedback.innerHTML = `<span class="wrong-text">回答错误。</span> 正确答案：<span class="correct-text">${escapeHtml(correctLabel)}</span>${escapeHtml(explanation)}`;
  }
  finishQuestion();
}

function toggleMultipleAnswer(index, button) {
  if (answered) return;
  if (selectedAnswers.has(index)) {
    selectedAnswers.delete(index);
    button.classList.remove("selected");
    button.setAttribute("aria-pressed", "false");
  } else {
    selectedAnswers.add(index);
    button.classList.add("selected");
    button.setAttribute("aria-pressed", "true");
  }
  submitButton.disabled = selectedAnswers.size === 0;
  actions.hidden = false;
  submitButton.hidden = false;
  nextButton.hidden = true;
  feedback.textContent = selectedAnswers.size ? `已选择 ${selectedAnswers.size} 项，请确认后提交。` : "请选择所有正确选项，再点击提交答案。";
}

function submitMultipleAnswer() {
  if (answered || selectedAnswers.size === 0) return;
  answered = true;
  const correctAnswers = [...currentQuestion.answer].sort((a, b) => a - b);
  const selected = [...selectedAnswers].sort((a, b) => a - b);
  const isCorrect = correctAnswers.length === selected.length && correctAnswers.every((value, index) => value === selected[index]);

  const optionButtons = [...optionsContainer.querySelectorAll(".option")];
  optionButtons.forEach((button, index) => {
    button.disabled = true;
    const isCorrectOption = correctAnswers.includes(index);
    const wasSelected = selectedAnswers.has(index);
    if (isCorrectOption) button.classList.add("correct");
    if (wasSelected && !isCorrectOption) button.classList.add("wrong");
  });

  const answerText = correctAnswers.map(index => `${letters[index]}. ${currentQuestion.options[index]}`).join("；");
  if (isCorrect) {
    feedback.innerHTML = `<span class="correct-text">回答正确！</span>`;
  } else {
    feedback.innerHTML = `<span class="wrong-text">回答错误。</span> 正确答案：<span class="correct-text">${escapeHtml(answerText)}</span>`;
  }
  submitButton.hidden = true;
  finishQuestion();
}

function finishQuestion() {
  completedCount += 1;
  progress.textContent = `已完成 ${completedCount} 题`;
  actions.hidden = false;
  submitButton.hidden = true;
  nextButton.hidden = false;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

submitButton.addEventListener("click", submitMultipleAnswer);
nextButton.addEventListener("click", loadNextQuestion);
loadNextQuestion();
