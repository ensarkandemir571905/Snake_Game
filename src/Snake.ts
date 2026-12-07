import { GameObject } from "./GameObject.js";

interface Segment {
  x: number;
  y: number;
}

export class Snake extends GameObject {
  private body: Segment[] = [];
  private dx = 1;
  private dy = 0;

  // Merkt sich, ob die Schlange beim nächsten Schritt wachsen soll.
  private growPending = false;

  constructor(startX: number, startY: number) {
    super(startX, startY, "lime");
    this.body.push({ x: startX, y: startY });
    this.body.push({ x: startX - 1, y: startY });
    this.body.push({ x: startX - 2, y: startY });
  }

  setDirection(dx: number, dy: number): void {
    if (dx === -this.dx && dy === -this.dy) {
      return;
    }
    this.dx = dx;
    this.dy = dy;
  }

  // Wird aufgerufen, wenn die Schlange Futter gefressen hat.
  // Sie wächst nicht sofort, sondern beim nächsten Schritt.
  grow(): void {
    this.growPending = true;
  }

  move(): void {
    this.x += this.dx;
    this.y += this.dy;
    this.body.unshift({ x: this.x, y: this.y });

    if (this.growPending) {
      // Schwanzspitze NICHT entfernen: Die Schlange wird ein Segment länger.
      this.growPending = false;
    } else {
      this.body.pop();
    }
  }

  // Ist der Kopf außerhalb des Spielfelds?
  // "||" bedeutet "oder", wie in C#.
  hitsWall(gridSize: number): boolean {
    return (
      this.x < 0 ||
      this.y < 0 ||
      this.x >= gridSize ||
      this.y >= gridSize
    );
  }

  // Ist der Kopf auf einem anderen Körperteil?
  hitsItself(): boolean {
    // slice(1) macht eine Kopie der Liste ohne das erste Element (den Kopf).
    // some(...) prüft, ob mindestens ein Segment auf der Kopfposition liegt.
    // "(segment) => ..." ist eine Lambda-Funktion wie in C#.
    return this.body
      .slice(1)
      .some((segment) => segment.x === this.x && segment.y === this.y);
  }

  override draw(ctx: CanvasRenderingContext2D, tileSize: number): void {
    ctx.fillStyle = this.color;
    for (const segment of this.body) {
      ctx.fillRect(
        segment.x * tileSize,
        segment.y * tileSize,
        tileSize - 1,
        tileSize - 1
      );
    }
  }
}