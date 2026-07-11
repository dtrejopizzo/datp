"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Post {
  slug: string;
  title: string;
  date: string;
  description?: string;
  html: string;
}

interface BlogClientProps {
  posts: Post[];
}

export default function BlogClient({ posts }: BlogClientProps) {
  const [selectedPostSlug, setSelectedPostSlug] = useState("");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const matched = posts.find((p) => p.slug === hash || p.slug.endsWith(hash));
      setSelectedPostSlug(matched?.slug || posts[0]?.slug || "");
    } else {
      setSelectedPostSlug(posts[0]?.slug || "");
    }
  }, [posts]);

  useEffect(() => {
    if (selectedPostSlug) {
      window.location.hash = selectedPostSlug;
    }
  }, [selectedPostSlug]);

  const selectedPost = posts.find((post) => post.slug === selectedPostSlug);

  return (
    <main className="grid grid-cols-1 md:grid-cols-[18%_82%] gap-8">
      <aside className="space-y-3 sticky top-10 h-fit">
        <h2 className="text-base font-semibold">Notes</h2>
        <div className="space-y-3">
          {posts.map((post) => (
            <article key={post.slug}>
              <Link
                href={`/blog#${post.slug}`}
                className={`block py-1 underline decoration-neutral-300 underline-offset-4 hover:decoration-black dark:decoration-neutral-700 dark:hover:decoration-white ${
                  selectedPostSlug === post.slug ? "font-semibold" : ""
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedPostSlug(post.slug);
                }}
              >
                <time
                  className="tabular-nums text-neutral-500 dark:text-neutral-400 text-xs"
                  dateTime={post.date}
                >
                  {post.date}
                </time>
                <h3 className="text-sm font-medium mt-1">{post.title}</h3>
              </Link>
            </article>
          ))}
        </div>
      </aside>

      <div className="space-y-7 text-base leading-7">
        <h1 className="text-xl font-semibold">Notes</h1>

        {selectedPost && (
          <article className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold">{selectedPost.title}</h2>
              <time
                className="tabular-nums text-neutral-500 dark:text-neutral-400 text-sm"
                dateTime={selectedPost.date}
              >
                {selectedPost.date}
              </time>
            </div>

            {selectedPost.description && (
              <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-400 italic">
                {selectedPost.description}
              </p>
            )}

            <div
              className="prose prose-neutral dark:prose-invert max-w-none prose-img:rounded-sm prose-img:my-6"
              dangerouslySetInnerHTML={{ __html: selectedPost.html }}
            />
          </article>
        )}
      </div>
    </main>
  );
}
