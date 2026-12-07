import { Food } from "./Food.js";
import { Snake } from "./Snake.js";

const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d")!;

const tileSize = 20;
const gridSize = 20;

const food = new Food(gridSize);
const snake = new Snake(10, 10);

// "let" statt "const": Diese Werte ändern sich während des Spiels.
let score = 0;
let gameOver = false;

document.addEventListener("keydown", (event) => {
  // Nach Game Over startet die Eingabetaste das Spiel neu,
  // indem sie die Seite neu lädt. "return" beendet die Funktion hier.
  if (gameOver && event.key === "Enter") {
    location.reload();
    return;
  }

  switch (event.key) {
    case "ArrowUp":
      snake.setDirection(0, -1);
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

function gameLoop(): void {
  // Nach Game Over bleibt das Bild stehen.
  if (gameOver) {
    return;
  }

  snake.move();

  // Wand oder eigenen Körper getroffen?
  if (snake.hitsWall(gridSize) || snake.hitsItself()) {
    gameOver = true;
  }

  // Liegt der Kopf auf dem Futter?
  if (snake.x === food.x && snake.y === food.y) {
    snake.grow();
    food.respawn();
    score++; // erhöht score um 1
  }

  // Feld löschen und alles neu zeichnen.
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  food.draw(ctx, tileSize);
  snake.draw(ctx, tileSize);

  // Punkte oben links anzeigen.
  // Die Schreibweise mit Backticks (`...${score}`) fügt den Wert
  // der Variable in den Text ein, wie $"..." in C#.
  ctx.fillStyle = "white";
  ctx.font = "16px Arial";
  ctx.textAlign = "left";
  ctx.fillText(`Punkte: ${score}`, 8, 20);

  // Game-Over-Anzeige in der Mitte.
  if (gameOver) {
    ctx.textAlign = "center";
    ctx.font = "32px Arial";
    ctx.fillText("Game Over", canvas.width / 2, canvas.height / 2);
    ctx.font = "16px Arial";
    ctx.fillText(
      "Enter = Neustart",
      canvas.width / 2,
      canvas.height / 2 + 30
    );
  }
}

setInterval(gameLoop, 150);