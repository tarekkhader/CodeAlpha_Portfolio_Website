const bars = document.querySelector(".bars");
const nav = document.querySelector("nav");

bars.addEventListener("click", () => {
  nav.classList.toggle("active");
});

let NavLinkActive = document.querySelector("a.active");
let AllNavLinks = document.querySelectorAll("nav a");

AllNavLinks.forEach((ele) => {
  ele.addEventListener("click", function () {
    NavLinkActive.classList.remove("active");
    this.classList.add("active");
    NavLinkActive = this;
  });
});

// hanel form submtion
let button = document.getElementById("btnsub");
let inputName = document.getElementById("inputname");
let inputEmail = document.getElementById("inputemail");
let textarea = document.getElementById("textarea");
let errorname = document.getElementById("errorname");
let erroremail = document.getElementById("erroremail");
let errortextarea = document.getElementById("errortextarea");

let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

button.addEventListener("click", (e) => {
  // e.preventDefault();
  console.log("Button clicked!");
  if (inputName.value === "") {
    e.preventDefault();
    errorname.style.display = "block";
  } else if (!emailRegex.test(inputEmail.value)) {
    e.preventDefault();
    erroremail.style.display = "block";
  } else if (textarea.value.length <= 15) {
    e.preventDefault();
    errortextarea.style.display = "block";
  }
});
