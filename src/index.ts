import { Food } from "./Food.js";
import { Snake } from "./Snake.js";

const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d")!;

const tileSize = 20;
const gridSize = 20;

const food = new Food(gridSize);
const snake = new Snake(10, 10); // Start in der Mitte des Feldes

// Auf Tastendrücke reagieren.
// "(event) => { ... }" ist eine Lambda-Funktion wie in C#.
document.addEventListener("keydown", (event) => {
  // switch vergleicht event.key mit den einzelnen "case"-Werten.
  switch (event.key) {
    case "ArrowUp":
      snake.setDirection(0, -1); // y wird kleiner = nach oben
      break;
    case "ArrowDown":
      snake.setDirection(0, 1);
      break;
    case "ArrowLeft":
      snake.setDirection(-1, 0);
      break;
    case "ArrowRight":
      snake.setDirection(1, 0);
      break;
  }
});

// Ein Durchlauf des Spiels: bewegen, Feld löschen, alles neu zeichnen.
function gameLoop(): void {
  snake.move();

  // Das ganze Feld schwarz übermalen, sonst bleiben alte Bilder stehen.
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  food.draw(ctx, tileSize);
  snake.draw(ctx, tileSize);
}

// Ruft gameLoop alle 150 Millisekunden auf.
setInterval(gameLoop, 150);