// Die Elternklasse aus der anderen Datei holen.
// Das ".js" am Ende ist richtig: Der Browser lädt später die
// übersetzte JavaScript-Datei, nicht die TypeScript-Datei.
import { GameObject } from "./GameObject.js";

// "extends" = Vererbung: Food übernimmt x, y, color und draw()
// von GameObject, ohne dass wir sie neu schreiben müssen.
export class Food extends GameObject {
  // "private" legt ein Feld an, das nur innerhalb von Food sichtbar ist
  // (Kapselung). gridSize ist die Anzahl der Kacheln pro Seite.
  constructor(private gridSize: number) {
    // super(...) ruft den Konstruktor der Elternklasse auf
    // (wie "base(...)" in C#). Start bei 0/0, Farbe rot.
    super(0, 0, "red");

    // Gleich beim Erzeugen eine zufällige Position setzen.
    this.respawn();
  }

  // Setzt das Futter auf eine zufällige Kachel.
  respawn(): void {
    // Math.random() liefert eine Zahl von 0 bis knapp unter 1.
    // Mal gridSize und mit Math.floor abgerundet ergibt das eine
    // ganze Zahl von 0 bis gridSize - 1.
    this.x = Math.floor(Math.random() * this.gridSize);
    this.y = Math.floor(Math.random() * this.gridSize);
  }
}