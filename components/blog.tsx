"use client"

import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react'
import { formatDate, truncateText } from '@/lib/utils'

export function Blog() {
  const blogPosts = [
    {
      title: 'Building Scalable Web Applications with Next.js 14',
      excerpt: 'Learn how to leverage the latest features of Next.js 14 to build high-performance, scalable web applications. We\'ll cover App Router, Server Components, and optimization techniques.',
      content: 'Full article content would go here...',
      publishedAt: '2024-01-15',
      readTime: '8 min read',
      category: 'Web Development',
      slug: 'building-scalable-web-applications-nextjs-14',
      featured: true
    },
    {
      title: 'The Future of AI in Web Development',
      excerpt: 'Explore how artificial intelligence is transforming the way we build and maintain websites. From automated testing to intelligent user interfaces, AI is reshaping the development landscape.',
      content: 'Full article content would go here...',
      publishedAt: '2024-01-10',
      readTime: '6 min read',
      category: 'AI & Technology',
      slug: 'future-ai-web-development',
      featured: true
    },
    {
      title: 'Mastering TypeScript: Advanced Patterns and Best Practices',
      excerpt: 'Dive deep into advanced TypeScript patterns, generic types, utility types, and best practices that will make your code more maintainable and type-safe.',
      content: 'Full article content would go here...',
      publishedAt: '2024-01-05',
      readTime: '10 min read',
      category: 'Programming',
      slug: 'mastering-typescript-advanced-patterns',
      featured: false
    },
    {
      title: 'Optimizing React Performance: A Comprehensive Guide',
      excerpt: 'Learn essential techniques to optimize your React applications, including memoization, code splitting, and performance monitoring tools.',
      content: 'Full article content would go here...',
      publishedAt: '2023-12-28',
      readTime: '12 min read',
      category: 'Frontend',
      slug: 'optimizing-react-performance-guide',
      featured: false
    },
    {
      title: 'Building RESTful APIs with Node.js and Express',
      excerpt: 'A complete guide to building robust, scalable REST APIs using Node.js and Express. Includes authentication, validation, and error handling.',
      content: 'Full article content would go here...',
      publishedAt: '2023-12-20',
      readTime: '15 min read',
      category: 'Backend',
      slug: 'building-restful-apis-nodejs-express',
      featured: false
    },
    {
      title: 'CSS Grid vs Flexbox: When to Use Each',
      excerpt: 'Understand the differences between CSS Grid and Flexbox, and learn when to use each layout system for optimal responsive design.',
      content: 'Full article content would go here...',
      publishedAt: '2023-12-15',
      readTime: '7 min read',
      category: 'CSS',
      slug: 'css-grid-vs-flexbox-when-to-use',
      featured: false
    }
  ]

  const categories = ['All', 'Web Development', 'AI & Technology', 'Programming', 'Frontend', 'Backend', 'CSS']

  return (
    <section id="blog" className="section-padding bg-white dark:bg-dark-100">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Latest <span className="text-gradient">Blog Posts</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            I share insights, tutorials, and thoughts about web development, technology, and the future of the web. 
            Here are some of my recent articles.
          </p>
        </motion.div>

        {/* Featured Blog Posts */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {blogPosts.filter(post => post.featured).map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-sm font-medium rounded-full mb-4">
                  {post.category}
                </span>
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                  {post.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                  {truncateText(post.excerpt, 150)}
                </p>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Calendar size={16} />
                    <span>{formatDate(post.publishedAt)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock size={16} />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center text-primary-600 dark:text-primary-400 font-medium group-hover:text-primary-700 dark:group-hover:text-primary-300 transition-colors duration-200">
                <span>Read Article</span>
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* All Blog Posts Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-2xl font-bold mb-8 text-gray-800 dark:text-gray-200">
            All Articles
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.filter(post => !post.featured).map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card group hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <div className="mb-4">
                  <span className="inline-block px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs font-medium rounded-full mb-3">
                    {post.category}
                  </span>
                  <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                    {truncateText(post.title, 60)}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-3">
                    {truncateText(post.excerpt, 100)}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{formatDate(post.publishedAt)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center text-primary-600 dark:text-primary-400 text-sm font-medium group-hover:text-primary-700 dark:group-hover:text-primary-300 transition-colors duration-200">
                  <span>Read More</span>
                  <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 rounded-2xl p-8">
            <div className="max-w-2xl mx-auto">
              <BookOpen size={48} className="text-primary-600 dark:text-primary-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                Stay Updated with My Latest Insights
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Get notified when I publish new articles about web development, technology trends, and best practices.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary">
                  Subscribe to Newsletter
                </button>
                <button className="btn-secondary">
                  View All Posts
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
