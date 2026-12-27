// The little race at the top: tap an animal to give it a point. First to 6 wins.
const target = 6;
const lanes = [...document.querySelectorAll("#track li")];
const say = document.getElementById("say"), again = document.getElementById("again");
let points = [3, 2, 2, 0];
const name = (i) => lanes[i].querySelector("button").dataset.name;

function show() {
  lanes.forEach((lane, i) => {
    lane.style.setProperty("--n", points[i]);
    lane.querySelector(".pts").textContent = points[i];
  });
  const top = Math.max(...points), ahead = points.flatMap((p, i) => (p === top ? [i] : []));
  const won = top >= target;
  lanes.forEach((lane, i) => {
    lane.classList.toggle("won", won && points[i] === top);
    // Not disabled, so the keyboard keeps its place.
    lane.querySelector("button").setAttribute("aria-disabled", won);
  });
  again.hidden = !won;
  if (won) say.textContent = `${name(ahead[0])} wins!`;
  else if (top === 0) say.textContent = "Ready to race! Tap an animal";
  else if (ahead.length > 1) say.textContent = "It's level at the front!";
  else say.textContent = `${name(ahead[0])} is ahead! ${target - top} more to go`;
}

lanes.forEach((lane, i) => lane.querySelector("button").addEventListener("click", () => {
  if (Math.max(...points) >= target) return;
  points[i] += 1;
  show();
}));
again.addEventListener("click", () => {
  points = [0, 0, 0, 0];
  show();
  lanes[0].querySelector("button").focus();
});
