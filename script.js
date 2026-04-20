// Quiz logic
function submitQuiz(){
let score=0;
let output="";

// Q1
let q1=document.getElementById("q1").value.toLowerCase();
if(q1.includes("interactive")){score++; output+="<p style='color:green;'>Q1 Correct</p>";}
else{output+="<p style='color:red;'>Q1 Incorrect</p>";}

// Q2
let q2=document.querySelector('input[name="q2"]:checked');
if(q2 && q2.value==="element"){score++; output+="<p style='color:green;'>Q2 Correct</p>";}
else{output+="<p style='color:red;'>Q2 Incorrect</p>";}

// Q3
let q3=document.querySelector('input[name="q3"]:checked');
if(q3 && q3.value==="getElementById"){score++; output+="<p style='color:green;'>Q3 Correct</p>";}
else{output+="<p style='color:red;'>Q3 Incorrect</p>";}

// Q4
let q4=document.querySelector('input[name="q4"]:checked');
if(q4 && q4.value==="Document Object Model"){score++; output+="<p style='color:green;'>Q4 Correct</p>";}
else{output+="<p style='color:red;'>Q4 Incorrect</p>";}

// Q5
let selected=document.querySelectorAll(".q5:checked");
let values=[...selected].map(x=>x.value);
if(values.includes("click") && values.includes("hover") && values.length===2){
score++; output+="<p style='color:green;'>Q5 Correct</p>";
}else{
output+="<p style='color:red;'>Q5 Incorrect</p>";
}

let pass = score>=3 ? "PASS":"FAIL";
document.getElementById("result").innerHTML=
`<h2>${pass}</h2><h3>Score: ${score}/5</h3>${output}`;
}

function resetQuiz(){
document.getElementById("quizForm").reset();
document.getElementById("result").innerHTML="";
}