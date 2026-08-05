// ============================
// Loading Screen
// ============================

window.addEventListener("load", () => {

setTimeout(() => {

document.getElementById("loading-screen").style.opacity = "0";

setTimeout(() => {

document.getElementById("loading-screen").style.display = "none";

},1000);

},2000);

});


// ============================
// Typing Animation
// ============================

const message =

`I know I hurt you...

And I'm truly sorry.

You are the most precious person in my life.

Every smile of yours means everything to me.

Please forgive me, Hubby. ❤️`;

const typingText = document.getElementById("typing-text");

let i = 0;

function type(){

if(i < message.length){

typingText.innerHTML += message.charAt(i);

i++;

setTimeout(type,40);

}

}

setTimeout(type,2500);


// ============================
// Open Letter
// ============================

const popup = document.getElementById("letterPopup");

const openBtn = document.getElementById("openLetter");

const closeBtn = document.getElementById("closeLetter");

openBtn.onclick = ()=>{

popup.classList.add("show");

createConfetti();

};

closeBtn.onclick = ()=>{

popup.classList.remove("show");

};


// ============================
// Floating Hearts
// ============================

function createHeart(){

const heart = document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(5+Math.random()*4)+"s";

heart.style.fontSize=(18+Math.random()*22)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createHeart,600);


// ============================
// Falling Petals
// ============================

function createPetal(){

const petal=document.createElement("div");

petal.className="petal";

petal.innerHTML="🌸";

petal.style.left=Math.random()*100+"vw";

petal.style.animationDuration=(6+Math.random()*5)+"s";

petal.style.fontSize=(18+Math.random()*18)+"px";

document.body.appendChild(petal);

setTimeout(()=>{

petal.remove();

},11000);

}

setInterval(createPetal,800);


// ============================
// Sparkles
// ============================

function sparkle(){

const s=document.createElement("div");

s.className="sparkle";

s.style.left=Math.random()*100+"vw";

s.style.top=Math.random()*100+"vh";

document.body.appendChild(s);

setTimeout(()=>{

s.remove();

},2000);

}

setInterval(sparkle,300);


// ============================
// Confetti
// ============================

function createConfetti(){

const colors=[

"#ff4d88",

"#ffb6d5",

"#ffd54f",

"#ffffff",

"#ff80ab"

];

for(let i=0;i<150;i++){

const c=document.createElement("div");

c.className="confetti";

c.style.left=Math.random()*100+"vw";

c.style.background=colors[Math.floor(Math.random()*colors.length)];

c.style.animationDuration=(3+Math.random()*3)+"s";

document.body.appendChild(c);

setTimeout(()=>{

c.remove();

},6000);

}

}


// ============================
// Close popup by clicking outside
// ============================

window.onclick=(e)=>{

if(e.target==popup){

popup.classList.remove("show");

}

};
// ========================================
// PART 5 - PREMIUM EFFECTS
// ========================================

// Teddy Bounce on Click

const teddy = document.querySelector(".teddy");

if(teddy){

teddy.addEventListener("click",()=>{

teddy.style.transform="scale(1.12) rotate(-5deg)";

setTimeout(()=>{

teddy.style.transform="";

},300);

heartBurst();

});

}


// ========================================
// Heart Burst Effect
// ========================================

function heartBurst(){

for(let i=0;i<25;i++){

let heart=document.createElement("div");

heart.innerHTML="💖";

heart.style.position="fixed";

heart.style.left=(window.innerWidth/2)+"px";

heart.style.top=(window.innerHeight/2-100)+"px";

heart.style.fontSize=(18+Math.random()*18)+"px";

heart.style.pointerEvents="none";

heart.style.zIndex="9999";

let x=(Math.random()-0.5)*500;

let y=(Math.random()-0.5)*500;

heart.animate([

{

transform:"translate(0,0) scale(1)",

opacity:1

},

{

transform:`translate(${x}px,${y}px) scale(0)`,

opacity:0

}

],{

duration:1800,

easing:"ease-out"

});

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},1800);

}

}


// ========================================
// Button Glow Animation
// ========================================

setInterval(()=>{

openBtn.animate([

{

boxShadow:"0 0 10px #ff5d95"

},

{

boxShadow:"0 0 35px #ff9bc0"

},

{

boxShadow:"0 0 10px #ff5d95"

}

],{

duration:1500

});

},1700);


// ========================================
// Hearts Follow Finger (Mobile)
// ========================================

document.addEventListener("touchmove",(e)=>{

let heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="💗";

heart.style.left=e.touches[0].clientX+"px";

heart.style.top=e.touches[0].clientY+"px";

heart.style.position="fixed";

heart.style.animationDuration="2s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},2000);

});


// ========================================
// Welcome Popup
// ========================================

setTimeout(()=>{

alert("💖 Welcome Hubby... I made something special for you. 💖");

},3500);


// ========================================
// Floating Love Quotes
// ========================================

const quotes=[

"You are my favorite person ❤️",

"Forever Yours 🌸",

"I Love You 🥺",

"Please Forgive Me 💖",

"My Heart Belongs To You ❤️"

];

function floatingQuote(){

let q=document.createElement("div");

q.innerHTML=quotes[Math.floor(Math.random()*quotes.length)];

q.style.position="fixed";

q.style.left=Math.random()*80+"vw";

q.style.bottom="-50px";

q.style.color="#ff4d88";

q.style.fontWeight="600";

q.style.pointerEvents="none";

q.style.zIndex="10";

q.animate([

{

transform:"translateY(0)",

opacity:0

},

{

opacity:1

},

{

transform:"translateY(-110vh)",

opacity:0

}

],{

duration:9000

});

document.body.appendChild(q);

setTimeout(()=>{

q.remove();

},9000);

}

setInterval(floatingQuote,7000);


// ========================================
// Finished
// ========================================

console.log("❤️ I'm Sorry Hubby Website Loaded Successfully ❤️");