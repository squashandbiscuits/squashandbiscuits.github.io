// Have a go: the game in miniature. These are real ideas and tips from the free themes.
const ideas = [
  ["Monkey", "Swing your arms and scratch your head", "monkey", "It's an animal!"],
  ["Chef", "Stir a big pot and have a taste", "cook", "It's a person!"],
  ["Brushing your teeth", "Brush up and down, then spit", "toothbrush", "I'm doing something!"],
  ["Penguin", "Arms by your sides, then waddle", "penguin", "It's an animal!"],
  ["Juggler", "Throw lots of balls up and catch them", "person-juggling", "It's a person!"],
  ["Building a snowman", "Roll a big ball, then add a carrot nose", "snowman", "I'm doing something!"],
  ["Flamingo", "Stand on one leg and bend your neck", "flamingo", "It's an animal!"],
  ["Flying a kite", "Look up high and pull on the string", "kite", "I'm doing something!"],
  ["Frog", "Crouch down low, then jump up", "frog", "It's an animal!"],
  ["Elephant", "Make a long trunk with one arm and sway it", "elephant", "It's an animal!"],
];
const $ = (id) => document.getElementById(id);
let now = 0, acting = false;

function show() {
  const [word, tip, picture, clue] = ideas[now];
  $("look").textContent = acting ? "Act it out!" : "Only you look!";
  // While acting, the answer isn't on the screen, just like the app.
  $("picture").src = `pics/${acting ? "shushing-face" : picture}.svg`;
  $("word").textContent = acting ? clue : word;
  $("tip").textContent = acting ? "No talking. Everyone else, guess!" : tip;
  $("change").hidden = acting;
  $("ready").textContent = acting ? "Done!" : "I'm ready!";
}
const next = () => { now = (now + 1) % ideas.length; };
$("change").addEventListener("click", () => { next(); show(); });
$("ready").addEventListener("click", () => { if (acting) next(); acting = !acting; show(); });
$("buttons").hidden = false;
