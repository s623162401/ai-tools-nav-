import Link from 'next/link'
import type { Tool } from '@/lib/tools'
import { platformLabels } from '@/lib/tools'

interface ToolCardProps {
  tool: Tool
  showCategory?: boolean
}

export default function ToolCard({ tool, showCategory }: ToolCardProps) {
  const categoryMap: Record<string, { icon: string; name: string }> = {
    'ai-chat': { icon: '💬', name: 'AI对话' },
    'ai-painting': { icon: '🎨', name: 'AI绘画' },
    'ai-writing': { icon: '✍️', name: 'AI写作' },
    'ai-video': { icon: '🎬', name: 'AI视频' },
    'ai-coding': { icon: '💻', name: 'AI编程' },
    'ai-office': { icon: '📊', name: 'AI办公' },
    'ai-audio': { icon: '🎵', name: 'AI音频' },
    'ai-marketing': { icon: '📢', name: 'AI营销' },
  }

  const cat = categoryMap[tool.category]

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="block group bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-lg transition-all duration-300 overflow-hidden relative"
    >
      {/* Badges */}
      <div className="absolute top-3 right-3 flex gap-1.5 z-10">
        {tool.isNew && (
          <span className="px-2 py-0.5 text-[10px] font-bold bg-green-500 text-white rounded-full">NEW</span>
        )}
        {tool.isHot && (
          <span className="px-2 py-0.5 text-[10px] font-bold bg-red-500 text-white rounded-full">HOT</span>
        )}
      </div>

      <div className="p-4 sm:p-5">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center text-2xl flex-shrink-0 shadow-sm">
            {tool.logo ? (
              <span className="text-xl font-bold">{tool.name[0]}</span>
            ) : (
              <span>🔧</span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-gray-900 dark:text-white truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {tool.name}
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-yellow-500">★</span>
              <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{tool.rating}</span>
              <span className="text-xs text-gray-400">({(tool.ratingCount / 1000).toFixed(0)}k)</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-3 leading-relaxed">
          {tool.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {tool.chinaAccessible ? (
            <span className="px-2 py-0.5 text-[11px] bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-md font-medium">
              ✓ 国内可访问
            </span>
          ) : (
            <span className="px-2 py-0.5 text-[11px] bg-red-50 dark:bg-red-900/30 text-red-500 dark:text-red-400 rounded-md font-medium">
              ✗ 需特殊网络
            </span>
          )}
          {tool.chineseSupport && (
            <span className="px-2 py-0.5 text-[11px] bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-md">
              中文
            </span>
          )}
          {tool.tags.slice(0, 2).map(tag => (
            <span
              key={tag}
              className="px-2 py-0.5 text-[11px] bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-50 dark:border-gray-700/50">
          <div className={`text-xs font-medium ${tool.isFree ? 'text-green-600' : 'text-amber-600'}`}>
            {tool.pricing}
          </div>
          <div className="flex items-center gap-1">
            {tool.platforms.slice(0, 2).map(p => (
              <span key={p} className="text-[10px] text-gray-400 bg-gray-50 dark:bg-gray-700 px-1.5 py-0.5 rounded">
                {platformLabels[p] || p}
              </span>
            ))}
            {tool.platforms.length > 2 && (
              <span className="text-[10px] text-gray-400">+{tool.platforms.length - 2}</span>
            )}
          </div>
        </div>

        {/* Category badge */}
        {showCategory && cat && (
          <div className="absolute top-3 left-3">
            <span className="px-2 py-0.5 text-[10px] bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full text-gray-500">
              {cat.icon} {cat.name}
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}
