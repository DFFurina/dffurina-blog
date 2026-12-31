import { getCollection, type CollectionEntry } from 'astro:content';
import readingTime from 'reading-time';

export type Post = CollectionEntry<'blog'>;
export type Memory = CollectionEntry<'memories'>;

export const POSTS_PER_PAGE = 5;

/** 已发布文章，按日期从新到旧。 */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf(),
  );
}

/** 已发布的想法，按日期从新到旧。 */
export async function getMemories(): Promise<Memory[]> {
  const memories = await getCollection('memories', ({ data }) => !data.draft);
  return memories.sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

export function getMemoryAnchor(memory: Memory): string {
  return `memory-${encodeURIComponent(memory.id.replace(/\.md$/, ''))}`;
}

/** 文件可以放在分类子目录里，路由仍以分类字段和文件名生成。 */
export function getPostSlug(post: Post): string {
  return post.id.replace(/\.md$/, '').split('/').pop() ?? post.id;
}

function encodePath(value: string): string {
  return value.split('/').map(encodeURIComponent).join('/');
}

export function getPostPath(post: Post): string {
  return `/blog/${encodePath(post.data.category)}/${encodePath(getPostSlug(post))}/`;
}

export function getCategoryPath(category: string): string {
  return `/categories/${encodeURIComponent(category)}/`;
}

export function getTagPath(tag: string): string {
  return `/tags/${encodeURIComponent(tag)}/`;
}

export function getReadingMinutes(post: Post): number {
  return Math.max(1, Math.ceil(readingTime(post.body ?? '').minutes));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Shanghai',
  });
}

export function formatWeekday(date: Date): string {
  return date.toLocaleDateString('zh-CN', {
    weekday: 'long',
    timeZone: 'Asia/Shanghai',
  });
}

export function getCategoryCounts(posts: Post[]): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    counts.set(post.data.category, (counts.get(post.data.category) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
}

export function getTagCounts(posts: Post[]): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

export function getTotalPages(total: number): number {
  return Math.max(1, Math.ceil(total / POSTS_PER_PAGE));
}
