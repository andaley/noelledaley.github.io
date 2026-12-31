import rss from '@astrojs/rss';
import { getPosts, postUrl } from '../lib/posts';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: 'Adrianne Daley',
    description: 'Posts and talks by Adrianne Daley.',
    site: context.site,
    items: posts.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.date,
      link: postUrl(entry),
      categories: [entry.data.categories],
    })),
  });
}
