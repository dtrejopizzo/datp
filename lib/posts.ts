import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const contentDirectory = path.join(process.cwd(), "content");

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  description?: string;
};

export type Post = PostSummary & {
  html: string;
};

export function getPosts(): PostSummary[] {
  const blogDirectory = path.join(contentDirectory, "blog");
  return fs
    .readdirSync(blogDirectory)
    .filter((filename) => filename.endsWith(".md"))
    .map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const filePath = path.join(blogDirectory, filename);
      const fileContents = fs.readFileSync(filePath, "utf8");
      const { data } = matter(fileContents);

      return {
        slug,
        title: String(data.title ?? slug),
        date: String(data.date ?? "1970-01-01"),
        description: data.description ? String(data.description) : undefined,
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getAllPosts(): Promise<Post[]> {
  const blogDirectory = path.join(contentDirectory, "blog");
  const filenames = fs
    .readdirSync(blogDirectory)
    .filter((filename) => filename.endsWith(".md"));

  const posts = await Promise.all(
    filenames.map(async (filename) => {
      const slug = filename.replace(/\.md$/, "");
      const filePath = path.join(blogDirectory, filename);
      const fileContents = fs.readFileSync(filePath, "utf8");
      const { content, data } = matter(fileContents);
      const processedContent = await remark().use(html).process(content);

      return {
        slug,
        title: String(data.title ?? slug),
        date: String(data.date ?? "1970-01-01"),
        description: data.description ? String(data.description) : undefined,
        html: processedContent.toString(),
      };
    })
  );

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  const blogDirectory = path.join(contentDirectory, "blog");
  const filePath = path.join(blogDirectory, `${safeSlug}.md`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContents = fs.readFileSync(filePath, "utf8");
  const { content, data } = matter(fileContents);
  const processedContent = await remark().use(html).process(content);

  return {
    slug: safeSlug,
    title: String(data.title ?? safeSlug),
    date: String(data.date ?? "1970-01-01"),
    description: data.description ? String(data.description) : undefined,
    html: processedContent.toString(),
  };
}
