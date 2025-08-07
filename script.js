const questionForm = document.getElementById("questionForm");
const questionList = document.getElementById("questionList");
const rightPane = document.getElementById("rightPane");

let questions = [];

questionForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const subject = document.getElementById("subject").value;
  const question = document.getElementById("question").value;

  const newQuestion = {
    id: Date.now(),
    subject,
    question,
    responses: []
  };

  questions.push(newQuestion);
  renderQuestions();
  questionForm.reset();
});

function renderQuestions() {
  questionList.innerHTML = "";
  questions.forEach(q => {
    const box = document.createElement("div");
    box.className = "question-box";
    box.innerHTML = `<strong>${q.subject}</strong><br>${q.question}`;
    box.onclick = () => showQuestionDetails(q.id);
    questionList.appendChild(box);
  });
}

function showQuestionDetails(id) {
  const q = questions.find(q => q.id === id);

  rightPane.innerHTML = `
    <h2>${q.subject}</h2>
    <p>${q.question}</p>

    <h3>Responses</h3>
    <div id="responses">${q.responses.map(r => `<div class="response"><strong>${r.name}</strong>: ${r.comment}</div>`).join("")}</div>

    <h3>Add Response</h3>
    <form id="responseForm">
      <input type="text" id="responder" placeholder="Your name" required />
      <textarea id="comment" placeholder="Your comment" required></textarea>
      <button type="submit">Submit</button>
    </form>

    <button id="resolveBtn">Resolve</button>
  `;

  document.getElementById("responseForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("responder").value;
    const comment = document.getElementById("comment").value;

    q.responses.push({ name, comment });
    showQuestionDetails(id); // Refresh
  });

  document.getElementById("resolveBtn").addEventListener("click", function () {
    questions = questions.filter(qn => qn.id !== id);
    renderQuestions();
    resetFormView();
  });
}

function resetFormView() {
  rightPane.innerHTML = `
    <h2>Submit a Question</h2>
    <form id="questionForm">
      <input type="text" id="subject" placeholder="Subject" required />
      <textarea id="question" placeholder="Question" required></textarea>
      <button type="submit">Submit</button>
    </form>
  `;

  document.getElementById("questionForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const subject = document.getElementById("subject").value;
    const question = document.getElementById("question").value;

    const newQuestion = {
      id: Date.now(),
      subject,
      question,
      responses: []
    };

    questions.push(newQuestion);
    renderQuestions();
    resetFormView();
  });
}
s