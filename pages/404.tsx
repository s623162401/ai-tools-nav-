import Link from 'next/link'
import SEO from '@/components/SEO'

export default function NotFound() {
  return (
    <>
      <SEO title="页面不存在" description="你访问的页面不存在" />
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="text-8xl mb-6">🤖</div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">404</h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mb-8">
          这个页面被 AI 吃了...看看别的吧
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="inline-block px-6 py-3 bg-primary-600 text-white rounded-full font-medium hover:bg-primary-700">
            返回首页 →
          </Link>
          <Link href="/search" className="inline-block px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full font-medium hover:bg-gray-200 dark:hover:bg-gray-700">
            搜索工具
          </Link>
        </div>
      </div>
    </>
  )
}
