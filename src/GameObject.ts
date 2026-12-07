// "export" macht die Klasse für andere Dateien sichtbar (zum Importieren).
// "abstract" heißt: Von dieser Klasse kann man kein Objekt direkt erzeugen,
// sie dient nur als gemeinsame Vorlage (Elternklasse) für andere Klassen.
export abstract class GameObject {
  // Konstruktor: Wird aufgerufen, wenn ein Objekt mit "new" erzeugt wird.
  // "public" vor einem Parameter legt automatisch ein Feld mit diesem
  // Namen an und befüllt es mit dem übergebenen Wert.
  constructor(
    public x: number,      // Position in Kacheln (waagrecht)
    public y: number,      // Position in Kacheln (senkrecht)
    public color: string   // Farbe, z. B. "red" oder "#00ff00"
  ) {}

  // Zeichnet das Objekt als gefülltes Quadrat auf die Zeichenfläche.
  // ctx      = der "Zeichenstift" des Canvas
  // tileSize = Seitenlänge einer Kachel in Pixeln
  // ": void" heißt: Die Methode gibt nichts zurück.
  draw(ctx: CanvasRenderingContext2D, tileSize: number): void {
    // Farbe einstellen, mit der gefüllt wird
    ctx.fillStyle = this.color;

    // Rechteck zeichnen: (x, y, Breite, Höhe) in Pixeln.
    // Kachelposition mal Kachelgröße ergibt die Pixelposition.
    ctx.fillRect(this.x * tileSize, this.y * tileSize, tileSize, tileSize);
  }
}