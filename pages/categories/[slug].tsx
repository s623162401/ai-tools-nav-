import { GetStaticProps, GetStaticPaths } from 'next'
import Link from 'next/link'
import SEO from '@/components/SEO'
import ToolCard from '@/components/ToolCard'
import AdPlacement from '@/components/AdPlacement'
import { getCategoryBySlug, getToolsByCategory, getAllCategories } from '@/lib/tools'
import type { Category, Tool } from '@/lib/tools'

interface CategoryPageProps {
  category: Category
  tools: Tool[]
}

export default function CategoryPage({ category, tools }: CategoryPageProps) {
  if (!category) return null

  return (
    <>
      <SEO
        title={`${category.icon} ${category.name}工具推荐 - AI工具导航`}
        description={`精选 ${tools.length} 款 ${category.name} 工具。${category.description}。找到最适合你的 ${category.name} 工具。`}
        keywords={category.keywords.join(',')}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500 mb-8">
          <Link href="/" className="hover:text-primary-600 transition-colors">首页</Link>
          <span>/</span>
          <span className="text-gray-700 dark:text-gray-300">{category.icon} {category.name}</span>
        </nav>

        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 sm:p-8 mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            {category.icon} {category.name}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            {category.description} — 共收录 <strong className="text-primary-600">{tools.length}</strong> 款工具
          </p>
        </div>

        {/* Sub-category nav */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Link
            href="/categories/ai-chat"
            className="category-pill"
          >💬 AI对话</Link>
          <Link href="/categories/ai-painting" className="category-pill">🎨 AI绘画</Link>
          <Link href="/categories/ai-writing" className="category-pill">✍️ AI写作</Link>
          <Link href="/categories/ai-video" className="category-pill">🎬 AI视频</Link>
          <Link href="/categories/ai-coding" className="category-pill">💻 AI编程</Link>
          <Link href="/categories/ai-office" className="category-pill">📊 AI办公</Link>
          <Link href="/categories/ai-audio" className="category-pill">🎵 AI音频</Link>
          <Link href="/categories/ai-marketing" className="category-pill">📢 AI营销</Link>
        </div>

        {/* Tool Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool, idx) => (
            <div key={tool.slug}>
              <ToolCard tool={tool} />
              {/* 每6个工具插入一个原生广告 */}
              {(idx + 1) % 6 === 0 && idx !== tools.length - 1 && (
                <div className="mt-4">
                  <AdPlacement type="in-feed" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty state */}
        {tools.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-400 dark:text-gray-500">该分类暂无工具，敬请期待</p>
          </div>
        )}
      </div>
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const categories = getAllCategories()
  return {
    paths: categories.map(c => ({ params: { slug: c.slug } })),
    fallback: false,
  }
}

export const getStaticProps: GetStaticProps<CategoryPageProps> = async ({ params }) => {
  const slug = params?.slug as string
  const category = getCategoryBySlug(slug)
  if (!category) return { notFound: true }
  return {
    props: {
      category,
      tools: getToolsByCategory(slug),
    },
  }
}
