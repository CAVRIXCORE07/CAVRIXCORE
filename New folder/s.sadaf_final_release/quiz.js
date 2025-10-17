const questions = [
  {q: "What is 2 + 2?", options:["3","4","5","6"], answer:1},
  {q: "What is capital of India?", options:["Delhi","Mumbai","Kolkata","Jaipur"], answer:0}
];
let current=0, score=0, timer;

function showQuestion(){
  if(current>=questions.length){ document.getElementById('quiz-container').innerHTML=`<h3>Quiz Completed! Score: ${score}/${questions.length}</h3>`; return; }
  let q=questions[current];
  document.getElementById('question').innerText=q.q;
  document.getElementById('options').innerHTML='';
  q.options.forEach((opt,i)=>{
    let btn=document.createElement('button');
    btn.innerText=opt;
    btn.onclick=()=>{ if(i==q.answer) score++; current++; showQuestion(); };
    document.getElementById('options').appendChild(btn);
  });
  startTimer();
}

function startTimer(){
  let time=59;
  document.getElementById('timer').innerText=time;
  clearInterval(timer);
  timer=setInterval(()=>{
    time--;
    document.getElementById('timer').innerText=time;
    if(time<=0){ clearInterval(timer); current++; showQuestion(); }
  },1000);
}

showQuestion();
