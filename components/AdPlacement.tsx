interface AdPlacementProps {
  type: 'banner' | 'native' | 'sidebar' | 'in-feed'
  className?: string
}

export default function AdPlacement({ type, className = '' }: AdPlacementProps) {
  // 广告位占位 - 后续接入你的广告 SDK（穿山甲、优量汇等）
  const adConfig: Record<string, { label: string; w: number; h: number }> = {
    banner: { label: '横幅广告', w: 728, h: 90 },
    native: { label: '原生广告', w: 0, h: 0 },
    sidebar: { label: '侧边栏广告', w: 300, h: 250 },
    'in-feed': { label: '信息流广告', w: 0, h: 0 },
  }

  const config = adConfig[type]

  if (type === 'native' || type === 'in-feed') {
    return (
      <div className={`ad-placeholder ${className}`}>
        <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-6 text-center bg-gray-50/50 dark:bg-gray-800/50">
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-2">
            📢 {config.label} - 接入你的广告代码
          </p>
          <p className="text-[10px] text-gray-300 dark:text-gray-600">
            {/* 后续替换为实际广告代码 */}
            &lt;!-- {type} ad placement --&gt;
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`ad-placeholder flex justify-center ${className}`}>
      <div
        className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl flex flex-col items-center justify-center bg-gray-50/50 dark:bg-gray-800/50"
        style={{ width: Math.min(config.w, 320), height: Math.min(config.h, 90) }}
      >
        <p className="text-xs text-gray-400 dark:text-gray-500">📢 {config.label}</p>
        <p className="text-[10px] text-gray-300 dark:text-gray-600">{config.w}×{config.h}</p>
      </div>
    </div>
  )
}
