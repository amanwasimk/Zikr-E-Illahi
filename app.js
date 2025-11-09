const count_area=document.querySelector(".semi-circle");
const count_text=document.getElementById("counter");
const reset=document.getElementById("reset");
const zikr=document.getElementById("zikr");
const total=document.getElementById("total-text");
const click_sound=document.getElementById("click");
const completet_sound=document.getElementById("complete");


zikr.addEventListener('change',changeTotal);
count_area.addEventListener('click', handleClick);
reset.addEventListener('click', resetclick);

let zikrCounts = {
  durood: 0,
  istikfar: 0,
  rabi: 0
};
let currentZikr=zikr.value;
// console.log(currentZikr);
// count_text.innerText=zikrCounts[currentZikr];
// console.log(zikrCounts[currentZikr]);

 function handleClick(){
    let currentZikr=zikr.value;
    let current=parseInt(count_text.innerText)+1;
    zikrCounts[currentZikr]=current;
    console.log(zikrCounts[currentZikr]);
    console.log(currentZikr);
    let total_num=parseInt(total.innerText);
    count_text.innerText=current;
    if(current+1!==total_num){
      click_sound.currentTime=0;
      click_sound.play();}
    if(current+1===total_num){
      completet_sound.currentTime=0;
      completet_sound.play();
    }
   }

function resetclick(){
    count_text.innerText=0;
    }

function changeTotal(){
   //  const value=zikr.value;
    let currentZikr=zikr.value;
console.log(currentZikr);
count_text.innerText=zikrCounts[currentZikr];
console.log(zikrCounts[currentZikr]);

    if(currentZikr=='durood'){
      total.innerText=200;
      
   }if(currentZikr=='istikfar'){
      total.innerText=100;
   }
   if(currentZikr=='rabi'){
     total.innerText=100;
   }
    }
