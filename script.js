AOS.init({
  duration:1000,
  once:true,
  easing:'ease-in-out'
});

function toggleMenu(){
  const nav=document.getElementById("navMenu");
  nav.style.display=nav.style.display==="block"?"none":"block";
}

/* Simple typing animation */
const texts=[
  "Care With Compassion",
  "Advanced Medical Guidance",
  "Trusted Family Healthcare"
];

let count=0;
let index=0;
let currentText="";
let letter="";

(function type(){
  if(count===texts.length){
    count=0;
  }
  currentText=texts[count];
  letter=currentText.slice(0,++index);

  const heading=document.querySelector(".hero-content h2");
  if(heading){
    heading.textContent=letter;
  }

  if(letter.length===currentText.length){
    count++;
    index=0;
    setTimeout(type,1200);
  }else{
    setTimeout(type,70);
  }
})();
