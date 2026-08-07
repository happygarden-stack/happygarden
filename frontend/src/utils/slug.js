// Helper to generate clean, URL-friendly slugs from titles or text
export const slugify = (text, fallbackId = '') => {
  if (!text) return fallbackId ? String(fallbackId) : 'event';
  const clean = text
    .toString()
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

  return clean || (fallbackId ? String(fallbackId) : 'event');
};
