import { useState, useMemo, useCallback } from 'react'
import SEO from '@/components/SEO'
import AdPlacement from '@/components/AdPlacement'
import { getAllPrompts, getPromptsByCategory, searchPrompts, promptCategories } from '@/data/prompts'

interface PromptsPageProps {}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [text])

  return (
    <button
      onClick={handleCopy}
      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
        copied
          ? 'bg-green-500 text-white'
          : 'bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400'
      }`}
    >
      {copied ? '✅ 已复制' : '📋 复制'}
    </button>
  )
}

export default function PromptsPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const allPrompts = getAllPrompts()

  const filtered = useMemo(() => {
    let result = searchQuery ? searchPrompts(searchQuery) : allPrompts
    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory)
    }
    return result
  }, [activeCategory, searchQuery, allPrompts])

  return (
    <>
      <SEO
        title="AI 提示词库 - AI工具导航"
        description="收录 100+ 实用 AI 提示词，涵盖 AI 对话、绘画、写作、编程、办公、营销。一键复制，即拿即用。"
        keywords="AI提示词,Prompt,ChatGPT提示词,Midjourney提示词,AI绘画提示词,AIprompt"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            🎯 AI 提示词库
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 mb-2">
            精心整理的 AI 提示词，覆盖 6 大场景，一键复制即用
          </p>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            收录 {allPrompts.length}+ 条优质 Prompt，持续更新中
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-xl mx-auto">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="搜索提示词，如「小红书」「PPT」「Python」..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 text-sm rounded-full font-medium transition-all ${
              activeCategory === 'all'
                ? 'bg-primary-600 text-white shadow-sm'
                : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            🌟 全部
          </button>
          {promptCategories.map(cat => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`px-4 py-2 text-sm rounded-full font-medium transition-all ${
                activeCategory === cat.slug
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Prompt cards */}
        <div className="space-y-4">
          {filtered.map((prompt, idx) => (
            <div key={prompt.id}>
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-800 transition-all overflow-hidden">
                {/* Card header */}
                <div className="p-4 sm:p-5 border-b border-gray-50 dark:border-gray-700/50 flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {prompt.title}
                      </h3>
                      <span className="px-2 py-0.5 text-[10px] bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-full">
                        {prompt.tool}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                      💡 {prompt.usage}
                    </p>
                  </div>
                  <CopyButton text={prompt.content} />
                </div>
                {/* Card body - prompt content */}
                <div className="p-4 sm:p-5 bg-gray-50/50 dark:bg-gray-900/50">
                  <pre className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap font-sans">
                    {prompt.content}
                  </pre>
                </div>
                {/* Card footer */}
                <div className="px-4 sm:px-5 py-3 bg-gray-50/30 dark:bg-gray-900/30 border-t border-gray-50 dark:border-gray-700/50 flex flex-wrap gap-1.5">
                  {prompt.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 text-[10px] bg-white dark:bg-gray-800 text-gray-400 dark:text-gray-500 rounded-full border border-gray-100 dark:border-gray-700">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ad insertion every 6 prompts */}
              {(idx + 1) % 6 === 0 && idx !== filtered.length - 1 && (
                <div className="mt-4">
                  <AdPlacement type="in-feed" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-400 dark:text-gray-500">没找到匹配的提示词，试试其他关键词</p>
          </div>
        )}
      </div>
    </>
  )
}

export async function getStaticProps() {
  return { props: {} }
}
