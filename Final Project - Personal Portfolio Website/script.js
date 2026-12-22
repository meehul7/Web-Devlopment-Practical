const $ = id => document.getElementById(id);

// Greeting button
$("helloBtn").onclick = () => {
  const h = new Date().getHours();
  const time = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
  $("message").textContent = `${time}! Thanks for visiting my portfolio.`;
};

// Mobile menu
$("menuBtn").onclick = () => {
  const open = $("nav").classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded", open);
};
document.querySelectorAll("nav a").forEach(a => a.onclick = () => {
  $("nav").classList.remove("open");
  $("menuBtn").setAttribute("aria-expanded", false);
});

// Highlight the current section in the menu
const watcher = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting)
    document.querySelectorAll("nav a").forEach(a =>
      a.classList.toggle("active", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section").forEach(s => watcher.observe(s));

// Typing effect
const roles = ["B.Tech CSE Student", "Python Programmer", "Web Developer"];
let r = 0, c = 0, deleting = false;
function type() {
  c += deleting ? -1 : 1;
  $("typed").textContent = roles[r].slice(0, c);
  let wait = deleting ? 40 : 90;
  if (c === roles[r].length) { deleting = true; wait = 1400; }
  else if (c === 0) { deleting = false; r = (r + 1) % roles.length; }
  setTimeout(type, wait);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) type();

// Number guessing game
let secret, tries;
function newGame() {
  secret = Math.floor(Math.random() * 100) + 1;
  tries = 0;
  $("guess").value = "";
  $("result").textContent = "I’m thinking of a number…";
}
function check() {
  const n = Number($("guess").value);
  if (!Number.isInteger(n) || n < 1 || n > 100) {
    $("result").textContent = "Enter a whole number from 1 to 100.";
    return;
  }
  tries++;
  $("result").textContent =
    n === secret ? `Correct! You got it in ${tries} ${tries === 1 ? "try" : "tries"}.` :
    n > secret ? `${n} is too high. Try lower.` : `${n} is too low. Try higher.`;
}
$("guessBtn").onclick = check;
$("guess").onkeydown = e => { if (e.key === "Enter") check(); };
$("resetBtn").onclick = newGame;
newGame();
