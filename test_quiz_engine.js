const assert = require("node:assert/strict");
const { quiz, score } = require("./quiz_engine.js");
assert.equal(score([1,0,0]), 3);
assert.equal(score([0,0,1]), 1);
assert.equal(score([]), 0);
assert.equal(score([1]), 1);
assert.equal(quiz.length, 3);
assert.equal(quiz[0].choices[quiz[0].answer], "Queue");
console.log("Quiz model tests passed");
