// Smooth reveal animation

const observer = new IntersectionObserver((entries)=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show");
}
});
});

document.querySelectorAll("section").forEach(section=>{
observer.observe(section);
});

// Dynamic Year

const footer = document.querySelector("footer p");

if(footer){
footer.innerHTML =
`© ${new Date().getFullYear()} BINARIYO AI. All Rights Reserved.`;
}

// Fake AI typing effect

const aiMessage = document.querySelector(".ai");

if(aiMessage){

const text =
"Hi, I'm BINA AI. Your personal AI mentor.";

aiMessage.innerHTML = "";

let i = 0;

function type(){

if(i < text.length){

aiMessage.innerHTML += text.charAt(i);

i++;

setTimeout(type,40);

}

}

type();

}

// Floating mouse glow

const glow = document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "250px";
glow.style.height = "250px";
glow.style.borderRadius = "50%";
glow.style.pointerEvents = "none";
glow.style.background =
"radial-gradient(circle, rgba(0,212,255,.15), transparent 70%)";
glow.style.transform = "translate(-50%,-50%)";
glow.style.zIndex = "-1";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left = e.clientX + "px";
glow.style.top = e.clientY + "px";

});

// Hero buttons

const buttons = document.querySelectorAll("button");

buttons.forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform = "translateY(-3px)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform = "translateY(0px)";

});

});
