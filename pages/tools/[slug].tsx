import { GetStaticProps, GetStaticPaths } from 'next'
import Link from 'next/link'
import SEO from '@/components/SEO'
import ToolCard from '@/components/ToolCard'
import AdPlacement from '@/components/AdPlacement'
import { getToolBySlug, getRelatedTools, getAllTools, platformLabels } from '@/lib/tools'
import type { Tool } from '@/lib/tools'

interface ToolDetailProps {
  tool: Tool
  relatedTools: Tool[]
}

export default function ToolDetail({ tool, relatedTools }: ToolDetailProps) {
  if (!tool) return null

  const categoryMap: Record<string, { icon: string; name: string; slug: string }> = {
    'ai-chat': { icon: '💬', name: 'AI对话', slug: 'ai-chat' },
    'ai-painting': { icon: '🎨', name: 'AI绘画', slug: 'ai-painting' },
    'ai-writing': { icon: '✍️', name: 'AI写作', slug: 'ai-writing' },
    'ai-video': { icon: '🎬', name: 'AI视频', slug: 'ai-video' },
    'ai-coding': { icon: '💻', name: 'AI编程', slug: 'ai-coding' },
    'ai-office': { icon: '📊', name: 'AI办公', slug: 'ai-office' },
    'ai-audio': { icon: '🎵', name: 'AI音频', slug: 'ai-audio' },
    'ai-marketing': { icon: '📢', name: 'AI营销', slug: 'ai-marketing' },
  }
  const cat = categoryMap[tool.category]

  return (
    <>
      <SEO
        title={`${tool.name} - AI工具导航`}
        description={tool.description}
        keywords={[tool.name, ...tool.tags, cat?.name || ''].join(',')}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500 mb-6 flex-wrap">
          <Link href="/" className="hover:text-primary-600 transition-colors">首页</Link>
          <span>/</span>
          {cat && (
            <>
              <Link href={`/categories/${cat.slug}`} className="hover:text-primary-600 transition-colors">
                {cat.icon} {cat.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-gray-700 dark:text-gray-300">{tool.name}</span>
        </nav>

        {/* China accessibility warning */}
        {!tool.chinaAccessible && (
          <div className="mb-6 p-5 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl">
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">⚠️</span>
              <div>
                <h3 className="font-semibold text-amber-800 dark:text-amber-200 mb-1">
                  {tool.name} 在国内无法直接访问
                </h3>
                <p className="text-sm text-amber-700 dark:text-amber-300 mb-3">
                  该工具服务器位于海外，国内用户需要通过特殊网络环境才能使用。
                </p>
                {tool.domesticAlternative && (
                  <div className="flex items-start gap-2 p-3 bg-white/60 dark:bg-white/10 rounded-xl">
                    <span className="text-green-600 font-bold text-sm flex-shrink-0">💡 国内替代：</span>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{tool.domesticAlternative}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Hero */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 sm:p-8 mb-6">
              <div className="flex items-start gap-4 sm:gap-5 mb-6">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/30 dark:to-accent-900/30 flex items-center justify-center text-3xl sm:text-4xl flex-shrink-0 shadow-sm">
                  {tool.name[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{tool.name}</h1>
                    {tool.isNew && <span className="px-2.5 py-0.5 text-xs font-bold bg-green-500 text-white rounded-full">NEW</span>}
                    {tool.isHot && <span className="px-2.5 py-0.5 text-xs font-bold bg-red-500 text-white rounded-full">HOT</span>}
                  </div>
                  <div className="flex items-center gap-3 mt-2 flex-wrap">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500 text-lg">★</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{tool.rating}</span>
                      <span className="text-sm text-gray-400">({tool.ratingCount.toLocaleString()} 评价)</span>
                    </div>
                    <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${tool.isFree ? 'bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                      {tool.pricing}
                    </span>
                    {tool.chineseSupport && (
                      <span className="px-2.5 py-0.5 text-xs font-medium bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400 rounded-full">支持中文</span>
                    )}
                  </div>
                </div>
              </div>

              {/* CTA */}
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors shadow-sm"
              >
                访问官网 →
              </a>
            </div>

            {/* Description */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 sm:p-8 mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">📝 工具简介</h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{tool.description}</p>
            </div>

            {/* Features */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 sm:p-8 mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">✨ 核心功能</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tool.features.map(f => (
                  <div key={f} className="flex items-center gap-2.5 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                    <span className="text-primary-500">✓</span>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ad placement */}
            <AdPlacement type="banner" className="mb-6" />

            {/* Pricing */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 sm:p-8 mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">💰 价格信息</h2>
              <div className="flex items-center gap-3 mb-3">
                <span className={`px-3 py-1 text-sm font-semibold rounded-full ${tool.isFree ? 'bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                  {tool.pricing}
                </span>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{tool.pricingDetail}</p>
            </div>

            {/* Related Tools */}
            {relatedTools.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">🔗 相关推荐</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedTools.slice(0, 4).map(t => (
                    <ToolCard key={t.slug} tool={t} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Info */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">📋 基本信息</h3>
              <dl className="space-y-3">
                <div className="flex justify-between text-sm">
                  <dt className="text-gray-400">分类</dt>
                  <dd className="text-gray-700 dark:text-gray-300">
                    {cat && <>{cat.icon} {cat.name}</>}
                  </dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-gray-400">价格</dt>
                  <dd className="text-gray-700 dark:text-gray-300">{tool.pricing}</dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-gray-400">中文支持</dt>
                  <dd className={tool.chineseSupport ? 'text-green-600' : 'text-gray-400'}>
                    {tool.chineseSupport ? '✅ 支持' : '❌ 不支持'}
                  </dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-gray-400">支持平台</dt>
                  <dd className="flex flex-wrap gap-1 justify-end">
                    {tool.platforms.map(p => (
                      <span key={p} className="text-xs bg-gray-50 dark:bg-gray-700 px-1.5 py-0.5 rounded text-gray-600 dark:text-gray-300">
                        {platformLabels[p] || p}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Sidebar Ad */}
            <AdPlacement type="sidebar" />

            {/* Tags */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">🏷️ 标签</h3>
              <div className="flex flex-wrap gap-2">
                {tool.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 text-xs bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center px-6 py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors shadow-sm"
            >
              访问 {tool.name} 官网 →
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const tools = getAllTools()
  return {
    paths: tools.map(t => ({ params: { slug: t.slug } })),
    fallback: false,
  }
}

export const getStaticProps: GetStaticProps<ToolDetailProps> = async ({ params }) => {
  const slug = params?.slug as string
  const tool = getToolBySlug(slug)
  if (!tool) return { notFound: true }
  return {
    props: {
      tool,
      relatedTools: getRelatedTools(tool),
    },
  }
}
