export function formatCount(n: number): string {
  return `${n} characters`;
}

export function formatPath(p: string): string {
  const segments = p.split("/").filter((segment) => segment.length > 0);
  return segments.slice(-2).join("/");
}

export function tag(name: string): string {
  return `[${name}]`;
}
