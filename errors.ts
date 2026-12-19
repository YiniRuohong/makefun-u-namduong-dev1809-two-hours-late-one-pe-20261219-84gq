export class EntryError extends Error {
  readonly reason: string;

  constructor(reason: string) {
    super(`entry: ${reason}`);
    this.name = "EntryError";
    this.reason = reason;
  }

  override toString(): string {
    return `${this.name}: ${this.message}`;
  }
}
