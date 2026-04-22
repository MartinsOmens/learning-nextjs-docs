import { getPostBySlug } from "@/lib/posts";

import Link from "next/link";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPost({ params }: PageProps) {
  // ✅ unwrap params first
  const { slug } = await params;

  const post = await getPostBySlug(slug);

  if (!post) {
    return (
      <div className="p-8">
        <h1 className="text-3xl font-bold">Coming Soon</h1>
        <p>This post is not available yet.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex items-center justify-center flex-col bg-zinc-50 font-sans dark:bg-black p-8">
      <div className="max-w-4xl w-full bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {post.title}
          </h1>
          <p className="text-base text-gray-500 mb-6">{post.description}</p>
         
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            {post.content}
          </p>
          <Link href="/blog">
            <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
              Back to Blog
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
