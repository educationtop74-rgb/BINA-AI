// Smooth Scroll Animation

const observer = new IntersectionObserver((entries) => {

entries.forEach((entry) => {

if(entry.isIntersecting){

entry.target.style.opacity = "1";
entry.target.style.transform = "translateY(0)";

}

});

},{
threshold:0.1
});

document.querySelectorAll(
".feature-card,.course-card,.stat-card,.testimonial-card,.faq-item"
).forEach((el)=>{

el.style.opacity="0";
el.style.transform="translateY(50px)";
el.style.transition="all .8s ease";

observer.observe(el);

});

// Counter Animation

const counters = document.querySelectorAll(".stat-card h3");

counters.forEach(counter=>{

const updateCounter=()=>{

const target = counter.innerText.replace(/\D/g,'');

let count = +counter.getAttribute("data-count") || 0;

const increment = target/80;

if(count < target){

count += increment;

counter.setAttribute("data-count",count);

counter.innerText=Math.ceil(count)+"+";

setTimeout(updateCounter,20);

}else{

counter.innerText=target+"+";

}

};

updateCounter();

});

// Demo AI Chat

const input = document.querySelector(".chat-input input");
const button = document.querySelector(".chat-input button");
const chatBox = document.querySelector(".chat-box");

if(button){

button.addEventListener("click",()=>{

const text = input.value.trim();

if(text==="") return;

const userMessage = document.createElement("div");

userMessage.classList.add("message","user");

userMessage.innerText=text;

chatBox.appendChild(userMessage);

input.value="";

chatBox.scrollTop=chatBox.scrollHeight;

setTimeout(()=>{

const aiMessage=document.createElement("div");

aiMessage.classList.add("message","ai");

aiMessage.innerText=
"🤖 BINA AI Demo: Real Gemini AI integration will be connected soon.";

chatBox.appendChild(aiMessage);

chatBox.scrollTop=chatBox.scrollHeight;

},1000);

});

}

// Navbar Blur on Scroll

window.addEventListener("scroll",()=>{

const nav=document.querySelector(".navbar");

if(window.scrollY > 50){

nav.style.background="rgba(0,0,0,.5)";

}else{

nav.style.background="rgba(0,0,0,.2)";

}

});

// Floating Glow Effect

document.addEventListener("mousemove",(e)=>{

const glow=document.querySelector(".background-glow");

if(glow){

glow.style.left=(e.clientX/10)+"px";
glow.style.top=(e.clientY/10)+"px";

}

});
