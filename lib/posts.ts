export interface PostType {
  id: string;
  title: string;
  content: string;
  description: string;
  image: string;
  buttonText?: string;
  slug?: string;
}

export const posts: PostType[] = [
  {
    id: "1",
    title: "Getting Started with Next.js",
    description:
      "A beginner-friendly guide to the basics of Next.js, including routing and page rendering.",
    content: "Learn how to build modern web apps using Next.js step by step.",
    image: "/globe.svg",
    buttonText: "Read More",
    slug: "getting-started-nextjs",
  },
  {
    id: "2",
    title: "Understanding React Server Components",
    description:
      "Detailed explanations of React Server Components and how they fit into a Next.js app.",
    content: "A deep dive into how React Server Components work in Next.js.",
    image: "/file.svg",
    buttonText: "Learn More",
    slug: "react-server-components",
  },
  {
    id: "3",
    title: "Styling in Next.js",
    description:
      "Practical styling techniques for Next.js apps using CSS modules, Tailwind, and global styles.",
    content: "Explore different ways to style your Next.js applications.",
    image: "/window.svg",
    buttonText: "Explore",
    slug: "styling-nextjs",
  },
];

// function lives in same file
export async function getPosts() {
  return posts;
}

export async function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export async function fetchPosts() {
  return posts;
}

export  async function fetchPostBySlug(slug: string) {
  return posts.find((item) => item.id === slug);
}