const nav = document.querySelector(".nav");

window.addEventListener("scroll",()=>{
  nav.style.background = window.scrollY > 50 
    ? "rgba(0,0,0,.95)" 
    : "rgba(0,0,0,.7)";
});
const form = document.querySelector("form");

form.addEventListener("submit", e => {
  e.preventDefault();
  alert("Message sent successfully 🍣");
  form.reset();
});
