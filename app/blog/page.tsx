import BlogClient from "./BlogClient";
import { getAllPosts } from "@/lib/posts";

export default async function Blog() {
  const posts = await getAllPosts();
  return <BlogClient posts={posts} />;
}
