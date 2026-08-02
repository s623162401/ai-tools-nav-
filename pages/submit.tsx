import { useState } from 'react'
import SEO from '@/components/SEO'
import { getAllCategories } from '@/lib/tools'
import type { Category } from '@/lib/tools'

interface SubmitPageProps {
  categories: Category[]
}

export default function SubmitPage({ categories }: SubmitPageProps) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // 静态站点 — 显示提交成功，实际可接入表单服务（如飞书多维表格、Tally、腾讯问卷等）
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <>
        <SEO title="提交成功" description="感谢提交 AI 工具" />
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">提交成功！</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            感谢你的推荐，我们会在 24 小时内审核并收录。
          </p>
          <a href="/" className="inline-block px-6 py-3 bg-primary-600 text-white rounded-full font-medium hover:bg-primary-700">
            返回首页 →
          </a>
        </div>
      </>
    )
  }

  return (
    <>
      <SEO
        title="提交 AI 工具 - AI工具导航"
        description="推荐优秀的 AI 工具，帮助更多人发现好用的 AI 产品。"
        keywords="提交AI工具,推荐AI工具,AI工具收录"
      />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            🤖 提交 AI 工具
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            推荐优秀的 AI 工具，帮助更多人发现好用的产品
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 sm:p-8 space-y-6">
          {/* 工具名称 */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              工具名称 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="例如：ChatGPT"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* 官网链接 */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              官网链接 <span className="text-red-500">*</span>
            </label>
            <input
              type="url"
              required
              placeholder="https://"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* 分类 */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              工具分类 <span className="text-red-500">*</span>
            </label>
            <select
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">请选择分类</option>
              {categories.map(cat => (
                <option key={cat.slug} value={cat.slug}>{cat.icon} {cat.name}</option>
              ))}
            </select>
          </div>

          {/* 简介 */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              工具简介 <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows={3}
              placeholder="简单描述这个工具的功能和特点..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            />
          </div>

          {/* 价格 */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">价格</label>
            <select className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option value="">请选择</option>
              <option value="免费">免费</option>
              <option value="免费 + 付费">免费 + 付费</option>
              <option value="付费">付费</option>
            </select>
          </div>

          {/* 联系方式 */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">你的联系方式（选填）</label>
            <input
              type="text"
              placeholder="微信 / 邮箱，方便我们联系你"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors shadow-sm text-lg"
          >
            提交推荐 →
          </button>

          <p className="text-xs text-center text-gray-400 dark:text-gray-500">
            提交即表示你同意我们将该工具信息展示在网站上
          </p>
        </form>

        {/* Info */}
        <div className="mt-8 p-5 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
          <h3 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">📌 收录标准</h3>
          <ul className="text-sm text-blue-600 dark:text-blue-400 space-y-1">
            <li>• 必须是真实的 AI 相关工具或产品</li>
            <li>• 需有可访问的官网或使用入口</li>
            <li>• 优先收录有免费版本的 AI 工具</li>
            <li>• 审核通常在 24 小时内完成</li>
          </ul>
        </div>
      </div>
    </>
  )
}

export async function getStaticProps() {
  return {
    props: {
      categories: getAllCategories(),
    },
  }
}
