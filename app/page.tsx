import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl font-bold">Home Page For Future Tech Post</h1>
      <div className="flex items-center justify-center space-x-3.5 mt-5">
        <Link href="/blog">
          <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            Go to Blog
          </button>
        </Link>

        {/* -------------Learning on Nesting */}
        <Link href="/dashboard">
          <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
           Dashboard
          </button>
        </Link>
      </div>
    </div>
  );
}
