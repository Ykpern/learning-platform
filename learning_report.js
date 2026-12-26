const bank=[{q:"Which data structure is FIFO?",choices:["Stack","Queue","Tree"],answer:1,topic:"data structures"},{q:"Which protocol encrypts HTTP traffic?",choices:["TLS","DNS","FTP"],answer:0,topic:"security"},{q:"Which database uses tables and rows?",choices:["Relational","Vector only","No database"],answer:0,topic:"databases"}];
function baseAnalyze({answers}){
  const results=bank.map((q,i)=>{
    const selected=answers[i];if(selected!==undefined&&(!Number.isInteger(selected)||selected<0||selected>=q.choices.length))throw new Error("Invalid answer index");
    return {question:q.q,topic:q.topic,selected:selected===undefined?"unanswered":q.choices[selected],correctAnswer:q.choices[q.answer],correct:selected===q.answer};
  });
  return {score:results.filter(r=>r.correct).length,total:bank.length,accuracy:Math.round(100*results.filter(r=>r.correct).length/bank.length),unanswered:results.filter(r=>r.selected==="unanswered").length,review:results.filter(r=>!r.correct),results};
}
function analyze(data) {
  const inspect = typeof module !== "undefined" ? require("./mastery_tracker.js").inspect : globalThis.projectInsight;
  return {...baseAnalyze(data), engineeringAnalysis: inspect(data)};
}
function readData(){const text=document.getElementById("advanced-value").value.trim();const saved=JSON.parse(sessionStorage.getItem("engineering-quiz-results")||"[]");return {answers:text?text.split(",").map(x=>Number(x.trim())):saved};}

if(typeof module!=="undefined") module.exports={analyze};
if(typeof document!=="undefined"){
  const output=document.getElementById("advanced-report");
  const status=document.getElementById("advanced-status");
  const generate=document.getElementById("advanced-run");
  const download=document.getElementById("advanced-export");
  const history = typeof globalThis.ReportHistory === "function" ? new globalThis.ReportHistory() : null;
  let report=null;
  generate.addEventListener("click",()=>{
    try{
      report=analyze(readData());
      output.textContent=JSON.stringify(report,null,2);
      if (history) {
        history.record(report);
        document.getElementById("report-changes").textContent=history.entries.length<2?"Generate another report to compare.":JSON.stringify(history.latestChanges(),null,2);
      }
      status.textContent="Report generated locally.";
      download.disabled=false;
    }catch(error){
      status.textContent=error.message;
      output.textContent="";
      report=null;
      download.disabled=true;
    }
  });
  download.addEventListener("click",()=>{
    if(!report)return;
    const url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:"application/json"}));
    const link=document.createElement("a");
    link.href=url;
    link.download="analysis-report.json";
    link.click();
    URL.revokeObjectURL(url);
  });
}
