// Per-question practice scheduling based on correctness.
(function () {
"use strict";
function inspect({answers}) {
  if(!Array.isArray(answers)) throw Error("Invalid answers");
  const key=[1,0,0];
  const outcomes=key.map((correct,index)=>{
    const response=answers[index];
    const valid=Number.isInteger(response)&&response>=0;
    const mastery=valid&&correct===response;
    return {question:index+1,mastered:mastery,intervalDays:mastery?3:1,status:!valid?"unanswered":mastery?"review":"practice"};
  });
  return {outcomes,mastered:outcomes.filter(x=>x.mastered).length,practiceQueue:outcomes.filter(x=>!x.mastered).map(x=>x.question)};
}
if (typeof module !== "undefined") module.exports = { inspect };
else globalThis.projectInsight = inspect;
})();
