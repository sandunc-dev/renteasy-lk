export function toOwnerSlug(name = '') {
  return encodeURIComponent(
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9\u0D80-\u0DFF\s-]/g, '')
      .replace(/\s+/g, '-')
  );
}