import { GetStaticProps } from 'next'
import Link from 'next/link'
import SEO from '@/components/SEO'
import SearchBar from '@/components/SearchBar'
import ToolCard from '@/components/ToolCard'
import AdPlacement from '@/components/AdPlacement'
import { getAllTools, getHotTools, getNewTools, getAllCategories } from '@/lib/tools'
import type { Tool, Category } from '@/lib/tools'

interface HomeProps {
  hotTools: Tool[]
  newTools: Tool[]
  categories: Category[]
  toolCount: number
}

export default function Home({ hotTools, newTools, categories, toolCount }: HomeProps) {
  return (
    <>
      <SEO
        title="AI工具导航 - 发现最好用的AI工具"
        description={`收录 ${toolCount}+ 款 AI 工具，涵盖 AI 绘画、AI 写作、AI 视频、AI 编程、AI 办公等热门领域。帮你找到最适合的 AI 工具，提升工作和创作效率。`}
        keywords="AI工具,AI导航,AI绘画,AI写作,AI视频,AI编程,AI办公,ChatGPT,AI工具大全"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-gray-900 dark:via-gray-900 dark:to-primary-950">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-200/30 dark:bg-primary-800/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-200/30 dark:bg-accent-800/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            <span className="text-gray-900 dark:text-white">发现最好用的</span>
            <br className="sm:hidden" />
            <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 bg-clip-text text-transparent"> AI 工具</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-6">
            已收录 <strong className="text-primary-600 dark:text-primary-400">{toolCount}+</strong> 款 AI 工具，
            覆盖 <strong className="text-primary-600 dark:text-primary-400">{categories.length}</strong> 大热门分类
          </p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mb-8">
            AI 绘画 · AI 写作 · AI 对话 · AI 视频 · AI 编程 · AI 办公 · AI 音频 · AI 营销
          </p>
          <SearchBar large />
        </div>
      </section>

      {/* Category Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">📂 工具分类</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
          {categories.map(cat => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group p-4 sm:p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-md transition-all text-center"
            >
              <div className="text-3xl mb-2">{cat.icon}</div>
              <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {cat.name}
              </h3>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 line-clamp-2">
                {cat.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Hot Tools */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">🔥 热门推荐</h2>
          <Link href="/search" className="text-sm text-primary-600 hover:text-primary-500 font-medium">
            查看全部 →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hotTools.slice(0, 7).map(tool => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
          {/* 原生广告位 - 插入到卡片流中 */}
          <AdPlacement type="in-feed" />
        </div>
      </section>

      {/* New Tools */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">🆕 最新收录</h2>
          <Link href="/search" className="text-sm text-primary-600 hover:text-primary-500 font-medium">
            查看全部 →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {newTools.map(tool => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Blog & Prompts Quick Entry */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Blog entry */}
          <Link
            href="/blog"
            className="group bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-lg transition-all p-6 sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="text-4xl">📝</span>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors mb-2">
                  AI 教程与技巧
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">
                  VS Code 安装配置 · Stable Diffusion 本地部署 · Prompt 公式大全 · AI 副业指南
                </p>
                <span className="text-primary-600 dark:text-primary-400 text-sm font-medium">
                  4 篇教程 → 持续更新中
                </span>
              </div>
            </div>
          </Link>

          {/* Prompts entry */}
          <Link
            href="/prompts"
            className="group bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-lg transition-all p-6 sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="text-4xl">🎯</span>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors mb-2">
                  AI 提示词库
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-3">
                  30+ 精选 Prompt · 6 大场景 · 一键复制即用 · ChatGPT / Midjourney / Kimi 全覆盖
                </p>
                <span className="text-primary-600 dark:text-primary-400 text-sm font-medium">
                  浏览提示词库 →
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-8 sm:p-12 text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">🤖 你的 AI 工具还没被收录？</h2>
          <p className="text-primary-100 mb-6 max-w-lg mx-auto">
            欢迎开发者提交你的 AI 工具，获得更多曝光和用户
          </p>
          <Link
            href="/submit"
            className="inline-block px-8 py-3 bg-white text-primary-600 font-semibold rounded-full hover:bg-primary-50 transition-colors shadow-lg"
          >
            立即提交 →
          </Link>
        </div>
      </section>
    </>
  )
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const allTools = getAllTools()
  return {
    props: {
      hotTools: getHotTools(8),
      newTools: getNewTools(8),
      categories: getAllCategories(),
      toolCount: allTools.length,
    },
  }
}
