const red=document.getElementById('redBtn');
const green=document.getElementById('greenBtn');
const blue=document.getElementById('blueBtn');
const yellow=document.getElementById('yellowBtn');

red.addEventListener("click",function(){
  document.body.style.backgroundColor="red";
});

green.addEventListener("click",function(){
    document.body.style.backgroundColor="green"
});

blue.addEventListener("click",function(){
    document.body.style.backgroundColor="blue"
});

yellow.addEventListener("click",function(){
    document.body.style.backgroundColor="yellow"
});