
const questions=[
["Wie heißt die bekannte Fast-Fashion-Plattform?","shein"],
["Welche Plattform verkauft viele Produktarten?","temu"],
["Welche Plattform wurde 2008 gegründet?","shein"],
["Welche Plattform setzt auf Ultra-Fast-Fashion?","shein"],
["Welche Plattform wirbt mit extrem günstigen Preisen?","temu"],
["Welche Plattform konzentriert sich stärker auf Mode?","shein"],
["Welche Plattform bietet Elektronik und Haushaltswaren an?","temu"],
["Wie heißt der Konkurrent von Shein?","temu"],
["Welche Plattform nutzt Gamification?","temu"],
["Welche Plattform steht für Fast Fashion?","shein"]
];
let html='';
questions.forEach((q,i)=>{
html+=`<p>${i+1}. ${q[0]}</p><input id="q${i}">`;
});
document.getElementById('quizbox').innerHTML=html;

function checkQuiz(){
let score=0;
questions.forEach((q,i)=>{
if(document.getElementById('q'+i).value.trim().toLowerCase()==q[1]) score++;
});
document.getElementById('result').innerText=`Ergebnis: ${score} von ${questions.length} Punkten`;
}
