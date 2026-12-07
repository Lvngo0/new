// Google Apps Script 웹 앱 URL을 입력하면 제출 결과가 Google Sheets에 저장됩니다.
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyJf05lokoimkwwrTFxOQj4o1feMZc3LktMBiT4ITdbQuO9kFNEogmCZdi4DyO2P32Xtg/exec";

const quiz = [
  {
    question: "기본 매개변수(default parameter)에 대한 설명으로 알맞은 것은 무엇인가요?",
    options: ["함수 호출 후에만 값을 정할 수 있다.", "함수 정의 시 미리 기본값을 지정할 수 있다.", "모든 매개변수는 반드시 기본값이 있어야 한다.", "함수를 자동으로 실행하는 기능이다."],
    answer: 1,
    explanation: "기본 매개변수는 함수를 정의할 때 미리 기본값을 지정하는 매개변수입니다."
  },
  {
    question: '다음 코드에서 greet()를 호출했을 때 출력되는 것은 무엇인가요?\\n\\ndef greet(name="친구"):\\n    print("안녕", name)',
    options: ["안녕", "안녕 친구", "name 친구", "오류가 발생한다."],
    answer: 1,
    explanation: '인수를 전달하지 않았으므로 name의 기본값인 "친구"가 사용됩니다.'
  },
  {
    question: "다음 중 기본 매개변수를 올바르게 작성한 코드는 무엇인가요?",
    options: ["def test(a=10, b):", "def test(a, b=10):", "def test(=10, a):", "def test(a:, b=10):"],
    answer: 1,
    explanation: "기본값이 있는 매개변수는 기본값이 없는 매개변수 뒤에 작성해야 합니다."
  },
  {
    question: '다음 코드의 두 번째 호출 결과는 무엇인가요?\\n\\ndef add(a, b=5):\\n    return a + b\\n\\nadd(3, 2)',
    options: ["3", "5", "7", "8"],
    answer: 1,
    explanation: "b에 2를 직접 전달했으므로 기본값 5가 아니라 2가 사용됩니다. 따라서 3 + 2 = 5입니다."
  },
  {
    question: '다음 코드에서 print 결과는 무엇인가요?\\n\\ndef order(menu, count=1):\\n    print(menu, count)\\n\\norder("커피", 3)',
    options: ["커피 1", "커피 3", "3 커피", "오류가 발생한다."],
    answer: 1,
    explanation: 'count에 3을 전달했으므로 기본값 1 대신 3이 출력됩니다.'
  }
];

const questionsEl = document.getElementById("questions");
const form = document.getElementById("quizForm");
const resultPanel = document.getElementById("resultPanel");
const submitButton = document.getElementById("submitButton");

function renderQuestions() {
  questionsEl.innerHTML = quiz.map((q, index) => `
    <section class="question">
      <div class="question-title"><span class="q-num">Q${String(index + 1).padStart(2, "0")}</span><span>${escapeHTML(q.question).replaceAll("\\n", "<br>")}</span></div>
      <div class="options">
        ${q.options.map((option, optionIndex) => `
          <label class="option">
            <input type="radio" name="q${index}" value="${optionIndex}">
            <span>${String.fromCharCode(65 + optionIndex)}. ${escapeHTML(option)}</span>
          </label>
        `).join("")}
      </div>
    </section>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function updateProgress() {
  const answered = quiz.filter((_, i) => form.querySelector(`input[name="q${i}"]:checked`)).length;
  document.getElementById("answeredCount").textContent = answered;
  document.getElementById("progressFill").style.width = `${answered / quiz.length * 100}%`;
}

questionsEl.addEventListener("change", updateProgress);
renderQuestions();

form.addEventListener("submit", async event => {
  event.preventDefault();
 const studentId = document.getElementById("studentId").value.trim();
const studentName = document.getElementById("studentName").value.trim();
  if (!studentName) {
    document.getElementById("studentName").focus();
    return;
  }

  const answers = quiz.map((_, i) => {
    const selected = form.querySelector(`input[name="q${i}"]:checked`);
    return selected ? Number(selected.value) : null;
  });

  if (answers.some(answer => answer === null)) {
    alert("모든 문제에 답을 선택해 주세요.");
    const firstMissing = answers.findIndex(answer => answer === null);
    form.querySelector(`input[name="q${firstMissing}"]`).focus();
    return;
  }

  const score = answers.reduce((total, answer, i) => total + (answer === quiz[i].answer ? 20 : 0), 0);
  const submission = {
    studentId,
  studentName,
    answers: answers.map((answer, i) => ({
      question: i + 1,
      selected: String.fromCharCode(65 + answer),
      correct: String.fromCharCode(65 + quiz[i].answer),
      isCorrect: answer === quiz[i].answer
    })),
    score,
    total: 100,
    submittedAt: new Date().toISOString()
  };

  submitButton.disabled = true;
  submitButton.textContent = "제출 중...";

  let saveMessage = "답안이 이 화면에서 채점되었습니다. Google Sheets 연결은 아직 설정되지 않았습니다.";
  if (GOOGLE_SCRIPT_URL) {
    try {
      const body = new URLSearchParams({
        payload: JSON.stringify(submission)
      });
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body
      });
      saveMessage = "답안 제출 요청을 보냈습니다. Google Sheets에 기록되었는지 담당자에게 확인해 주세요.";
    } catch (error) {
      saveMessage = "점수는 채점되었지만 기록 전송에 실패했습니다. 네트워크 상태를 확인해 주세요.";
    }
  }

  resultPanel.hidden = false;
  resultPanel.innerHTML = `
    <h4>${escapeHTML(studentName)}님의 학습 결과</h4>
    <div class="score">${score} <span style="font-size:14px;color:#8993a1">/ 100점</span></div>
    <p>${score === 100 ? "완벽합니다! 기본 매개변수의 개념을 잘 이해했습니다." : score >= 3 ? "좋습니다! 틀린 문제의 해설을 다시 확인해 보세요." : "괜찮습니다. 학습 내용을 다시 읽고 한 번 더 복습해 보세요."}</p>
    <div class="result-list">${quiz.map((q, i) => `<div>문제 ${i + 1}: ${answers[i] === q.answer ? "정답" : "오답"} · ${escapeHTML(q.explanation)}</div>`).join("")}</div>
    <p style="margin-top:14px">${escapeHTML(saveMessage)}</p>
  `;
  resultPanel.scrollIntoView({behavior: "smooth", block: "center"});
  submitButton.textContent = "제출 완료";
});
