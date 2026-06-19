"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Calendar, Clock, ArrowRight, ArrowLeft } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "Building Modern Web Applications with Next.js 15",
    excerpt: "Explore the latest features in Next.js 15 and how they can improve your development workflow. Learn about the new app router, server components, and performance optimizations.",
    content: `
# Building Modern Web Applications with Next.js 15

Next.js 15 brings exciting new features that make building modern web applications faster and more efficient than ever before.

## Key Features

### 1. Improved App Router
The app router has been significantly enhanced with better performance and developer experience.

### 2. Server Components
Server components allow you to write components that run on the server, reducing client-side JavaScript.

### 3. Performance Optimizations
Automatic code splitting, image optimization, and more out-of-the-box optimizations.

## Getting Started

\`\`\`bash
npx create-next-app@latest my-app --typescript --tailwind --app
\`\`\`

This will create a new Next.js 15 project with TypeScript and Tailwind CSS configured.
    `,
    date: "2024-01-15",
    readTime: "5 min read",
    category: "Frontend",
    tags: ["Next.js", "React", "TypeScript"],
  },
  {
    id: 2,
    title: "Mastering TypeScript: Advanced Patterns and Best Practices",
    excerpt: "Dive deep into TypeScript advanced features including generics, utility types, decorators, and design patterns that will make your code more robust and maintainable.",
    content: `
# Mastering TypeScript: Advanced Patterns and Best Practices

TypeScript has become the standard for building scalable JavaScript applications. Let's explore advanced patterns.

## Advanced Generics

\`\`\`typescript
function createArray<T>(length: number, value: T): T[] {
  return Array(length).fill(value);
}

const stringArray = createArray<string>(3, "hello");
const numberArray = createArray<number>(3, 42);
\`\`\`

## Utility Types

TypeScript provides powerful utility types that help transform existing types:

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

type PublicUser = Omit<User, 'password'>;
type PartialUser = Partial<User>;
type RequiredUser = Required<User>;
\`\`\`
    `,
    date: "2024-01-10",
    readTime: "8 min read",
    category: "TypeScript",
    tags: ["TypeScript", "JavaScript", "Programming"],
  },
  {
    id: 3,
    title: "The Future of Web Development: AI-Powered Tools",
    excerpt: "Discover how AI is revolutionizing web development with tools like GitHub Copilot, automated testing, and intelligent code generation that boost productivity.",
    content: `
# The Future of Web Development: AI-Powered Tools

Artificial Intelligence is transforming how we write, test, and maintain code. Let's explore the current state and future possibilities.

## Current AI Tools

### 1. GitHub Copilot
AI-powered code completion that understands context and suggests entire functions.

### 2. Automated Testing
AI can generate test cases and identify potential bugs before they reach production.

### 3. Code Review
AI assistants can review code for best practices, security vulnerabilities, and performance issues.

## Benefits

- **Increased Productivity**: Write code faster with intelligent suggestions
- **Better Code Quality**: AI can catch common mistakes and suggest improvements
- **Learning Tool**: Great for learning new frameworks and patterns

## The Future

As AI continues to evolve, we can expect:
- More sophisticated code generation
- Automated debugging and optimization
- Intelligent project scaffolding
- Real-time code analysis and suggestions
    `,
    date: "2024-01-05",
    readTime: "6 min read",
    category: "AI",
    tags: ["AI", "Development", "Future"],
  },
  {
    id: 4,
    title: "Optimizing React Performance: A Comprehensive Guide",
    excerpt: "Learn advanced techniques for optimizing React applications including memoization, code splitting, lazy loading, and performance monitoring tools.",
    content: `
# Optimizing React Performance: A Comprehensive Guide

Performance optimization is crucial for providing a great user experience. Let's explore React optimization techniques.

## React.memo and useMemo

\`\`\`jsx
const ExpensiveComponent = React.memo(({ data }) => {
  const processedData = useMemo(() => {
    return data.map(item => item * 2);
  }, [data]);

  return <div>{processedData.join(', ')}</div>;
});
\`\`\`

## Code Splitting

\`\`\`jsx
const LazyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LazyComponent />
    </Suspense>
  );
}
\`\`\`

## Performance Monitoring

Use React DevTools Profiler to identify performance bottlenecks and optimize accordingly.
    `,
    date: "2023-12-28",
    readTime: "7 min read",
    category: "React",
    tags: ["React", "Performance", "Optimization"],
  },
];

const postsPerPage = 3;

export default function BlogSection() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPost, setSelectedPost] = useState<typeof blogPosts[0] | null>(null);

  const totalPages = Math.ceil(blogPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPosts = blogPosts.slice(startIndex, endIndex);

  return (
    <div className="min-h-screen py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Blog & Insights
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Thoughts, tutorials, and insights about web development and technology
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {currentPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700 cursor-pointer group hover:shadow-2xl transition-all"
              onClick={() => setSelectedPost(post)}
            >
              <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center text-white text-4xl font-bold opacity-20">
                  {post.title.charAt(0)}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(post.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center text-blue-600 dark:text-blue-400 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                  Read More <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center items-center gap-4"
          >
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>

            <div className="flex gap-2">
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`w-10 h-10 rounded-lg font-semibold transition-colors ${
                    currentPage === index + 1
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Blog Post Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(selectedPost.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {selectedPost.readTime}
                  </div>
                </div>

                <h2 className="text-3xl font-bold mb-4">{selectedPost.title}</h2>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedPost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="prose dark:prose-invert max-w-none">
                  <pre className="whitespace-pre-wrap text-sm bg-gray-100 dark:bg-gray-700 p-4 rounded-lg overflow-x-auto">
                    {selectedPost.content}
                  </pre>
                </div>

                <button
                  onClick={() => setSelectedPost(null)}
                  className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
} 