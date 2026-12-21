import fs from 'node:fs';
import path from 'node:path';
import { getCollection } from 'astro:content';

export function shuffle<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

function slugify(value: string): string {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const IMAGE_EXT_PRIORITY = ['.webp', '.png', '.jpg', '.jpeg'];

export function buildPublicImgLookup() {
  const exactMap = new Map<string, string>();
  const alnumMap = new Map<string, string>();
  const imgDir = path.join(process.cwd(), 'public', 'img');

  try {
    if (!fs.existsSync(imgDir)) return { exactMap, alnumMap };
    const entries = fs.readdirSync(imgDir, { withFileTypes: true })
      .filter(entry => entry.isFile())
      .map(entry => entry.name)
      .sort((a, b) => {
        const extA = path.extname(a).toLowerCase();
        const extB = path.extname(b).toLowerCase();
        const prioA = IMAGE_EXT_PRIORITY.indexOf(extA);
        const prioB = IMAGE_EXT_PRIORITY.indexOf(extB);
        return (prioA === -1 ? 99 : prioA) - (prioB === -1 ? 99 : prioB);
      });

    for (const fileName of entries) {
      const ext = path.extname(fileName).toLowerCase();
      if (!IMAGE_EXT_PRIORITY.includes(ext)) continue;
      const base = path.basename(fileName, path.extname(fileName));
      const lowKey = base.toLowerCase();
      const dashKey = lowKey.replace(/\s+/g, '-');
      const alnumKey = lowKey.replace(/[^a-z0-9]+/g, '');
      const urlPath = encodeURI(`/img/${fileName}`);

      if (!exactMap.has(lowKey)) exactMap.set(lowKey, urlPath);
      if (!exactMap.has(dashKey)) exactMap.set(dashKey, urlPath);
      if (alnumKey && !alnumMap.has(alnumKey)) alnumMap.set(alnumKey, urlPath);
    }
  } catch {
    // Abaikan jika folder public/img belum tersedia
  }

  return { exactMap, alnumMap };
}

export function resolvePartImageUrl(
  slug: string,
  title: string,
  currentUrl: string | undefined,
  lookup: { exactMap: Map<string, string>; alnumMap: Map<string, string> }
): string {
  const isPlaceholder = !currentUrl || currentUrl.includes('placeholder-product');
  if (!isPlaceholder && currentUrl) return currentUrl;

  const lowSlug = (slug || '').toLowerCase();
  const lowTitleDash = (title || '').toLowerCase().trim().replace(/\s+/g, '-');
  const alnumSlug = lowSlug.replace(/[^a-z0-9]+/g, '');

  return (
    lookup.exactMap.get(lowSlug) ||
    lookup.exactMap.get(lowTitleDash) ||
    lookup.alnumMap.get(alnumSlug) ||
    currentUrl ||
    '/placeholder-product.png'
  );
}

export async function getAllData() {
  const partsCollection = await getCollection('parts');
  const blogsCollection = await getCollection('blogs');
  const areasCollection = await getCollection('areas');
  const imgLookup = buildPublicImgLookup();

  const part = partsCollection.map(entry => {
    const slug = entry.data.slug || entry.id;
    return {
      ...entry.data,
      slug,
      fifu_image_url: resolvePartImageUrl(slug, entry.data.title, entry.data.fifu_image_url, imgLookup),
    };
  });

  const blog = blogsCollection
    .filter(entry => entry.data.draft !== true)
    .map(entry => ({
      ...entry.data,
      slug: entry.data.slug || entry.id,
      long_title: entry.data.long_title || entry.data.title,
    }));

  const area = areasCollection.map(entry => ({
    ...entry.data,
    slug: entry.data.slug || entry.id,
  }));

  const categories = [...new Set(part.map(p => p.category))].filter(Boolean).map(cat => ({
    name: cat,
    slug: slugify(cat)
  }));

  const manufacturers = [...new Set(part.map(p => p.manufacturer))].filter(Boolean).map(m => ({
    name: m,
    slug: slugify(m)
  }));

  return {
    part,
    blog,
    area,
    category: categories.filter(c => c.slug),
    manufacturer: manufacturers.filter(m => m.slug),
  };
}
