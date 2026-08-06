export function slugify(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function generateAppId(): string {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `APP-${n}`;
}
