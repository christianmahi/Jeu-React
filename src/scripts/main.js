
// importation de la classe Game.js
import Game from './game.js';


// mise en place de l'action des clics sur les boutons + les gestionnaires du clavier pour contrôler Greedy
const init = () => {
  const canvas = document.getElementById("playfield");
  const game = new Game(canvas);
  const button = document.getElementById("stopAndStartGame");

  button.addEventListener("click", () => {
    game.startAndStop();

    if (button.textContent === "Start") {
      button.textContent = "Stop";
    } else {
      button.textContent = "Start";
    }
  });

  window.addEventListener('keydown', game.keyDownActionHandler);
  window.addEventListener('keyup', game.keyUpActionHandler);
}

window.addEventListener('DOMContentLoaded', init);

//
console.log('le bundle a été généré');
