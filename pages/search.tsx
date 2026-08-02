import { useState, useMemo } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import SEO from '@/components/SEO'
import ToolCard from '@/components/ToolCard'
import SearchBar from '@/components/SearchBar'
import AdPlacement from '@/components/AdPlacement'
import { getAllTools, searchTools, getAllCategories } from '@/lib/tools'
import type { Tool, Category } from '@/lib/tools'

interface SearchPageProps {
  allTools: Tool[]
  categories: Category[]
}

export default function SearchPage({ allTools, categories }: SearchPageProps) {
  const router = useRouter()
  const query = (router.query.q as string) || ''
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [sortBy, setSortBy] = useState<'rating' | 'newest'>('rating')
  const [chinaOnly, setChinaOnly] = useState(false)

  const results = useMemo(() => {
    let filtered = query ? searchTools(query) : allTools
    if (selectedCategory) {
      filtered = filtered.filter(t => t.category === selectedCategory)
    }
    if (chinaOnly) {
      filtered = filtered.filter(t => t.chinaAccessible)
    }
    if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating)
    }
    return filtered
  }, [query, allTools, selectedCategory, sortBy, chinaOnly])

  const categoryMap = categories.reduce((acc, c) => {
    acc[c.slug] = c
    return acc
  }, {} as Record<string, Category>)

  return (
    <>
      <SEO
        title={query ? `搜索"${query}"的结果 - AI工具导航` : '浏览全部 AI 工具 - AI工具导航'}
        description={`浏览 ${allTools.length}+ 款 AI 工具，按分类筛选，按评分排序，找到最适合你的 AI 工具。`}
        keywords="AI工具搜索,AI工具筛选,AI工具列表"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search */}
        <div className="mb-8">
          <SearchBar large />
        </div>

        {query && (
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            搜索 "{query}" — 找到 {results.length} 个工具
          </h1>
        )}

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('')}
              className={`px-4 py-2 text-sm rounded-full font-medium transition-all ${!selectedCategory ? 'bg-primary-600 text-white' : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
            >
              全部
            </button>
            {categories.map(cat => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2 text-sm rounded-full font-medium transition-all ${selectedCategory === cat.slug ? 'bg-primary-600 text-white' : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>
          <div className="flex gap-2 sm:ml-auto">
            <button
              onClick={() => setChinaOnly(!chinaOnly)}
              className={`px-4 py-2 text-sm rounded-full font-medium transition-all ${
                chinaOnly
                  ? 'bg-green-600 text-white shadow-sm'
                  : 'bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-green-50 dark:hover:bg-green-900/20'
              }`}
            >
              🇨🇳 {chinaOnly ? '仅国内可访问' : '国内可访问'}
            </button>
            <button
              onClick={() => setSortBy('rating')}
              className={`px-4 py-2 text-sm rounded-full font-medium transition-all ${sortBy === 'rating' ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900' : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}
            >
              ⭐ 评分最高
            </button>
            <button
              onClick={() => setSortBy('newest')}
              className={`px-4 py-2 text-sm rounded-full font-medium transition-all ${sortBy === 'newest' ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900' : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}
            >
              🆕 最新收录
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((tool, idx) => (
            <div key={tool.slug}>
              <ToolCard tool={tool} showCategory={!selectedCategory} />
              {(idx + 1) % 6 === 0 && idx !== results.length - 1 && (
                <div className="mt-4"><AdPlacement type="in-feed" /></div>
              )}
            </div>
          ))}
        </div>

        {results.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-lg text-gray-400 dark:text-gray-500 mb-2">没找到与 "{query}" 相关的工具</p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mb-6">试试其他关键词，或提交新工具</p>
            <Link href="/submit" className="inline-block px-6 py-3 bg-primary-600 text-white rounded-full font-medium hover:bg-primary-700">
              提交工具 →
            </Link>
          </div>
        )}
      </div>
    </>
  )
}

export async function getStaticProps() {
  return {
    props: {
      allTools: getAllTools(),
      categories: getAllCategories(),
    },
  }
}
