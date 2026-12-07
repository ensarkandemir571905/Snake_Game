import { GameObject } from "./GameObject.js";

// Ein "interface" beschreibt nur die Form eines Objekts:
// Ein Segment hat eine x- und eine y-Position (Kachel).
interface Segment {
  x: number;
  y: number;
}

export class Snake extends GameObject {
  // Alle Körperteile. Das erste Element ist der Kopf.
  // "private" = nur innerhalb der Klasse Snake sichtbar.
  private body: Segment[] = [];

  // Bewegungsrichtung: dx = waagrecht, dy = senkrecht.
  // Start: nach rechts (x wird pro Schritt um 1 größer).
  private dx = 1;
  private dy = 0;

  constructor(startX: number, startY: number) {
    // Der Kopf ist die Position des GameObject (x, y), Farbe "lime".
    super(startX, startY, "lime");

    // Start mit 3 Segmenten: Kopf und zwei dahinter.
    this.body.push({ x: startX, y: startY });
    this.body.push({ x: startX - 1, y: startY });
    this.body.push({ x: startX - 2, y: startY });
  }

  // Ändert die Richtung, verbietet aber die direkte Umkehr,
  // sonst würde die Schlange sofort in sich selbst laufen.
  setDirection(dx: number, dy: number): void {
    if (dx === -this.dx && dy === -this.dy) {
      return; // Methode sofort beenden, nichts ändern
    }
    this.dx = dx;
    this.dy = dy;
  }

  // Ein Schritt nach vorne.
  move(): void {
    // Kopf um eine Kachel in Bewegungsrichtung verschieben.
    this.x += this.dx;
    this.y += this.dy;

    // Neuen Kopf vorne in die Liste einfügen ...
    this.body.unshift({ x: this.x, y: this.y });
    // ... und die Schwanzspitze hinten entfernen.
    // So sieht es aus, als würde die Schlange kriechen.
    this.body.pop();
  }

  // ÜBERSCHREIBEN: Die Elternklasse zeichnet nur ein Quadrat,
  // die Schlange zeichnet alle ihre Segmente.
  // "override" sagt TypeScript, dass wir mit Absicht eine
  // geerbte Methode ersetzen (wie in C#).
  override draw(ctx: CanvasRenderingContext2D, tileSize: number): void {
    ctx.fillStyle = this.color;
    // "for...of" läuft der Reihe nach durch jedes Element der Liste.
    for (const segment of this.body) {
      // "- 1" lässt einen kleinen Spalt, damit man die Segmente sieht.
      ctx.fillRect(
        segment.x * tileSize,
        segment.y * tileSize,
        tileSize - 1,
        tileSize - 1
      );
    }
  }
}