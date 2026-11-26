let start=document.getElementById("Startbtn");
let reset=document.getElementById("Resetbtn");
let stop=document.getElementById("StopBtn");
let clock=document.getElementById("clock");

let sec=0;
let min=0;
 
let time;

let is_run=false;

start.onclick=function(){
    if(is_run==true){
        return
    }
    is_run=true
    time=setInterval(function(){
        sec+=1
        if(sec==60){
            min+=1
            sec=0
        }
        clock.textContent=(min<=9?"0"+min:min)+":"+(sec<=9?"0"+sec:sec);
    },1000)
}


stop.onclick=function(){
    clearInterval(time)
    is_run=false;
}
reset.onclick=function(){
    clearInterval(time)
    sec=0
    min=0
    clock.textContent="00:00";
    is_run=false;
}