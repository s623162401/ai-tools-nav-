import { GetStaticProps, GetStaticPaths } from 'next'
import Link from 'next/link'
import SEO from '@/components/SEO'
import AdPlacement from '@/components/AdPlacement'
import { getBlogPostBySlug, getAllBlogPosts } from '@/data/blog-posts'
import type { BlogPost, BlogSection } from '@/data/blog-posts'

interface BlogDetailProps {
  post: BlogPost
}

function SectionBlock({ section }: { section: BlogSection }) {
  switch (section.type) {
    case 'heading':
      return (
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mt-10 mb-4">
          {section.content}
        </h2>
      )
    case 'text':
      return (
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
          {section.content}
        </p>
      )
    case 'tip':
      return (
        <div className="my-6 p-4 sm:p-5 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-xl flex items-start gap-3">
          <span className="text-xl flex-shrink-0">💡</span>
          <div>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide">小贴士</span>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-1 leading-relaxed">{section.content}</p>
          </div>
        </div>
      )
    case 'steps':
      return (
        <ol className="space-y-3 my-4">
          {section.items?.map((item, i) => (
            <li key={i} className="flex gap-3 text-gray-600 dark:text-gray-300">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <span className="leading-relaxed pt-0.5">{item}</span>
            </li>
          ))}
        </ol>
      )
    case 'code':
      return (
        <div className="my-4 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between px-4 py-2 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <span className="text-xs text-gray-400 font-mono">{section.lang || 'text'}</span>
            <span className="text-xs text-gray-400">📋 可复制</span>
          </div>
          <pre className="p-4 bg-white dark:bg-gray-900 overflow-x-auto text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap font-mono">
            {section.content}
          </pre>
        </div>
      )
    default:
      return null
  }
}

export default function BlogDetail({ post }: BlogDetailProps) {
  if (!post) return null

  return (
    <>
      <SEO
        title={`${post.title} - AI工具导航`}
        description={post.description}
        keywords={post.tags.join(',')}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-primary-600 transition-colors">首页</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-primary-600 transition-colors">教程</Link>
          <span>/</span>
          <span className="text-gray-700 dark:text-gray-300 truncate">{post.title}</span>
        </nav>

        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="px-3 py-1 text-xs font-medium bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full">
              {post.category}
            </span>
            <span className="text-sm text-gray-400">{post.date}</span>
            <span className="text-sm text-gray-400">⏱ {post.readTime}</span>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl sm:text-5xl">{post.coverEmoji}</span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
              {post.title}
            </h1>
          </div>
          <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed">
            {post.description}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {post.tags.map(tag => (
              <span key={tag} className="px-2.5 py-1 text-xs bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        </header>

        {/* Ad before content */}
        <AdPlacement type="banner" className="mb-8" />

        {/* Content sections */}
        <div className="prose-custom">
          {post.sections.map((section, i) => (
            <SectionBlock key={i} section={section} />
          ))}
        </div>

        {/* Ad after content */}
        <AdPlacement type="banner" className="mt-10 mb-8" />

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-500 font-medium"
          >
            ← 返回教程列表
          </Link>
        </div>

        {/* CTA */}
        <div className="mt-8 p-6 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-2xl border border-primary-100 dark:border-primary-800 text-center">
          <h3 className="font-bold text-gray-900 dark:text-white mb-2">🚀 发现更多 AI 工具</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            浏览 50+ 款 AI 工具，找到最适合你的那一款
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-full transition-colors"
          >
            浏览 AI 工具 →
          </Link>
        </div>
      </article>
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = getAllBlogPosts()
  return {
    paths: posts.map(p => ({ params: { slug: p.slug } })),
    fallback: false,
  }
}

export const getStaticProps: GetStaticProps<BlogDetailProps> = async ({ params }) => {
  const slug = params?.slug as string
  const post = getBlogPostBySlug(slug)
  if (!post) return { notFound: true }
  return { props: { post } }
}
