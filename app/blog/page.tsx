import { getPosts } from "@/lib/posts";
import Link from "next/link";

export default async function Blog() {
  const posts = await getPosts();
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black p-8">
      <h1 className="text-3xl font-bold mb-8">Blog Page</h1>
      <Link
        href="/"
        className="inline-flex items-center justify-center bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
      >
        Back to Home
      </Link>

      {posts.map((post) => (
        <div
          className="bg-white w-[500px] rounded-lg shadow-md p-6 mt-6 hover:shadow-lg transition-shadow cursor-pointer"
          key={post.id}
        >
          <h2 className="text-2xl font-bold mt-4">{post.title}</h2>
          <p className="text-gray-600 mt-2">{post.content}</p>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center justify-center bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
          >
            {post.buttonText}
          </Link>
        </div>
      ))}
    </div>
  );
}
