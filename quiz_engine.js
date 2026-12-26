"use strict";

const quiz = [
  { q: "Which data structure is FIFO?", choices: ["Stack", "Queue", "Tree"], answer: 1 },
  { q: "Which protocol encrypts HTTP traffic?", choices: ["TLS", "DNS", "FTP"], answer: 0 },
  { q: "Which database uses tables and rows?", choices: ["Relational", "Vector only", "No database"], answer: 0 }
];

function score(responses) {
  return responses.reduce((total, answer, index) => total + Number(answer === quiz[index]?.answer), 0);
}

function initialize() {
  const $ = id => document.getElementById(id);
  let index = 0;
  let answers = [];

  function render() {
    $("answers").replaceChildren();
    $("feedback").textContent = "";
    if (index === quiz.length) {
      sessionStorage.setItem("engineering-quiz-results", JSON.stringify(answers));
      $("question").textContent = "Result: " + score(answers) + "/" + quiz.length;
      $("progress").textContent = "Quiz complete";
      $("next").textContent = "Restart quiz";
      $("next").disabled = false;
      return;
    }
    const question = quiz[index];
    $("progress").textContent = "Question " + (index + 1) + " of " + quiz.length;
    $("question").textContent = question.q;
    $("next").textContent = "Next question";
    $("next").disabled = true;

    question.choices.forEach((choice, choiceIndex) => {
      const button = document.createElement("button");
      button.textContent = choice;
      button.onclick = () => {
        if (answers[index] !== undefined) return;
        answers[index] = choiceIndex;
        $("feedback").textContent = choiceIndex === question.answer ? "Correct!" :
          "Correct answer: " + question.choices[question.answer];
        for (const child of $("answers").children) child.disabled = true;
        $("next").disabled = false;
      };
      $("answers").append(button);
    });
  }

  $("next").addEventListener("click", () => {
    if (index === quiz.length) {
      index = 0;
      answers = [];
    } else if (answers[index] !== undefined) {
      index++;
    }
    render();
  });
  render();
}

if (typeof module !== "undefined") module.exports = { quiz, score };
if (typeof document !== "undefined") initialize();
