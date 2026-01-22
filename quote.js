
let quotes = [
  "Believe in yourself.",
  "Practice makes perfect.",
  "Never give up.",
  "Success comes with hard work.",
  "Stay positive."
];

let quoteEl = document.getElementById("quote");
let btn = document.getElementById("btn");

btn.addEventListener("click", function () {

  let randomIndex = Math.floor(Math.random() * quotes.length);

  quoteEl.innerText = quotes[randomIndex];
});
