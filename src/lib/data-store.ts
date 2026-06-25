import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import { seedAssets, seedStories, type AssetListing, type ContentStory } from './mockData';

export interface AssetInput {
  title: string;
  summary: string;
  category: 'Automotive' | 'Real Estate';
  location: string;
  price: string;
  type: string;
  image: string;
  tags: string[];
  featured: boolean;
  cta: string;
  body: string[];
  highlights: string[];
  slug?: string;
}

export interface ContentInput {
  title: string;
  summary: string;
  category: string;
  author: string;
  readTime: string;
  image: string;
  body: string[];
  highlights: string[];
  slug?: string;
}

export interface LeadSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  assetId?: string;
  assetTitle?: string;
  createdAt: string;
}

const dataDir = path.join(process.cwd(), 'src', 'data');
const assetsPath = path.join(dataDir, 'assets.json');
const storiesPath = path.join(dataDir, 'content.json');
const leadsPath = path.join(dataDir, 'leads.json');

async function ensureDataFiles() {
  await fs.mkdir(dataDir, { recursive: true });

  const files = [
    [assetsPath, JSON.stringify(seedAssets, null, 2)],
    [storiesPath, JSON.stringify(seedStories, null, 2)],
    [leadsPath, JSON.stringify([], null, 2)],
  ] as const;

  for (const [filePath, content] of files) {
    try {
      await fs.access(filePath);
    } catch {
      await fs.writeFile(filePath, content, 'utf8');
    }
  }
}

async function readJsonFile<T>(filePath: string): Promise<T> {
  await ensureDataFiles();
  const raw = await fs.readFile(filePath, 'utf8');
  return JSON.parse(raw) as T;
}

async function writeJsonFile<T>(filePath: string, value: T) {
  await ensureDataFiles();
  await fs.writeFile(filePath, JSON.stringify(value, null, 2), 'utf8');
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export async function getAssets(): Promise<AssetListing[]> {
  return readJsonFile<AssetListing[]>(assetsPath);
}

export async function getAssetBySlug(slug: string): Promise<AssetListing | null> {
  const assets = await getAssets();
  return assets.find((item) => item.slug === slug) ?? null;
}

export async function createAsset(input: AssetInput): Promise<AssetListing> {
  const assets = await getAssets();
  const asset: AssetListing = {
    id: randomUUID(),
    slug: input.slug ?? slugify(input.title),
    title: input.title,
    summary: input.summary,
    category: input.category,
    location: input.location,
    price: input.price,
    type: input.type,
    image: input.image,
    tags: input.tags,
    featured: input.featured,
    cta: input.cta,
    body: input.body,
    highlights: input.highlights,
  };

  await writeJsonFile(assetsPath, [asset, ...assets]);
  return asset;
}

export async function updateAsset(id: string, input: Partial<AssetInput>): Promise<AssetListing | null> {
  const assets = await getAssets();
  const index = assets.findIndex((asset) => asset.id === id);

  if (index === -1) {
    return null;
  }

  const updatedAsset = {
    ...assets[index],
    ...(input.title ? { title: input.title } : {}),
    ...(input.summary ? { summary: input.summary } : {}),
    ...(input.category ? { category: input.category } : {}),
    ...(input.location ? { location: input.location } : {}),
    ...(input.price ? { price: input.price } : {}),
    ...(input.type ? { type: input.type } : {}),
    ...(input.image ? { image: input.image } : {}),
    ...(input.tags ? { tags: input.tags } : {}),
    ...(typeof input.featured === 'boolean' ? { featured: input.featured } : {}),
    ...(input.cta ? { cta: input.cta } : {}),
    ...(input.body ? { body: input.body } : {}),
    ...(input.highlights ? { highlights: input.highlights } : {}),
    ...(input.slug ? { slug: input.slug } : {}),
  } as AssetListing;

  assets[index] = updatedAsset;
  await writeJsonFile(assetsPath, assets);
  return updatedAsset;
}

export async function deleteAsset(id: string): Promise<boolean> {
  const assets = await getAssets();
  const filtered = assets.filter((asset) => asset.id !== id);

  if (filtered.length === assets.length) {
    return false;
  }

  await writeJsonFile(assetsPath, filtered);
  return true;
}

export async function getStories(): Promise<ContentStory[]> {
  return readJsonFile<ContentStory[]>(storiesPath);
}

export async function getStoryBySlug(slug: string): Promise<ContentStory | null> {
  const stories = await getStories();
  return stories.find((story) => story.slug === slug) ?? null;
}

export async function createStory(input: ContentInput): Promise<ContentStory> {
  const stories = await getStories();
  const story: ContentStory = {
    id: randomUUID(),
    slug: input.slug ?? slugify(input.title),
    title: input.title,
    summary: input.summary,
    category: input.category,
    author: input.author,
    readTime: input.readTime,
    image: input.image,
    body: input.body,
    highlights: input.highlights,
  };

  await writeJsonFile(storiesPath, [story, ...stories]);
  return story;
}

export async function updateStory(id: string, input: Partial<ContentInput>): Promise<ContentStory | null> {
  const stories = await getStories();
  const index = stories.findIndex((story) => story.id === id);

  if (index === -1) {
    return null;
  }

  const updatedStory = {
    ...stories[index],
    ...(input.title ? { title: input.title } : {}),
    ...(input.summary ? { summary: input.summary } : {}),
    ...(input.category ? { category: input.category } : {}),
    ...(input.author ? { author: input.author } : {}),
    ...(input.readTime ? { readTime: input.readTime } : {}),
    ...(input.image ? { image: input.image } : {}),
    ...(input.body ? { body: input.body } : {}),
    ...(input.highlights ? { highlights: input.highlights } : {}),
    ...(input.slug ? { slug: input.slug } : {}),
  } as ContentStory;

  stories[index] = updatedStory;
  await writeJsonFile(storiesPath, stories);
  return updatedStory;
}

export async function deleteStory(id: string): Promise<boolean> {
  const stories = await getStories();
  const filtered = stories.filter((story) => story.id !== id);

  if (filtered.length === stories.length) {
    return false;
  }

  await writeJsonFile(storiesPath, filtered);
  return true;
}

export async function createLead(input: Omit<LeadSubmission, 'id' | 'createdAt'>): Promise<LeadSubmission> {
  const leads = await readJsonFile<LeadSubmission[]>(leadsPath);
  const lead: LeadSubmission = {
    id: randomUUID(),
    name: input.name,
    email: input.email,
    phone: input.phone,
    message: input.message,
    assetId: input.assetId,
    assetTitle: input.assetTitle,
    createdAt: new Date().toISOString(),
  };

  await writeJsonFile(leadsPath, [lead, ...leads]);
  return lead;
}
