let seconds=0;
let minutes=0;
let timer= null;
    
const display=document.getElementById("display");
function updateTime(){
seconds++;
    
if (seconds ===60){
    seconds=0;
    minutes++;
}
if(minutes===60){
minutes=0;
hours++;
}
        
    let  m = minutes < 10? "0" + minutes: minutes;
    let s = seconds < 10? "0" +  seconds: seconds;
    display.textContent=`${m}:${s}`;
}
  
  document.getElementById("start").onclick = function () {
  if (timer !== null) return;
    timer = setInterval(updateTime, 1000);
};

 document.getElementById("stop").onclick = function () {
 clearInterval(timer);
 timer = null;
};

document.getElementById("reset").onclick = function () {
clearInterval(timer);
timer = null;
seconds = 0;
minutes = 0;
 hours = 0;
display.textContent = "00:00";
};