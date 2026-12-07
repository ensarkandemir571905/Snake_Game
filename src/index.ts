// Die Klasse Food aus ihrer Datei holen.
import { Food } from "./Food.js";

// Zeichenfläche und Zeichenstift holen (wie vorher).
const canvas = document.getElementById("gameCanvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d")!;

// 20 Kacheln pro Seite, jede 20 Pixel groß: 20 * 20 = 400 Pixel.
const tileSize = 20;
const gridSize = 20;

// Mit "new" ein Objekt aus dem Bauplan Food erzeugen.
// Es sucht sich beim Erzeugen eine zufällige Kachel aus.
const food = new Food(gridSize);

// Das Objekt zeichnet sich selbst auf die Zeichenfläche.
food.draw(ctx, tileSize);