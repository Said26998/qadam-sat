/* Qadam IELTS: adjustments to the shared content, run after ../content.js. */
GRP.splice(0, GRP.length, 'Foundations', 'Sentence Boundaries', 'Form, Structure, and Sense');
(function deSat(o){
  for(const k in o){ const v=o[k];
    if(typeof v==='string') o[k]=v.replace(/\bthe digital SAT\b/g,'the exam').replace(/\bthe SAT\b/g,'the exam').replace(/\bThe SAT\b/g,'The exam').replace(/\bSAT\b/g,'exam');
    else if(v && typeof v==='object') deSat(v); }
})(GRAMMAR);
READS.forEach(r=>{ r.sec=0; });
