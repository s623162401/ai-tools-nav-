import Link from 'next/link'
import { getAllCategories } from '@/lib/tools'

export default function Footer() {
  const categories = getAllCategories()
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🤖</span>
              <span className="text-lg font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                AI工具导航
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              发现最好用的 AI 工具，提升工作和创作效率。
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">工具分类</h3>
            <ul className="space-y-2">
              {categories.map(cat => (
                <li key={cat.slug}>
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    {cat.icon} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">快捷链接</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="footer-link">首页</Link></li>
              <li><Link href="/search" className="footer-link">搜索工具</Link></li>
              <li><Link href="/blog" className="footer-link">📝 教程</Link></li>
              <li><Link href="/prompts" className="footer-link">🎯 提示词</Link></li>
              <li><Link href="/submit" className="footer-link">提交工具</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">关于</h3>
            <ul className="space-y-2">
              <li><span className="footer-link cursor-default">📧 contact@ainav.cn</span></li>
              <li><span className="footer-link cursor-default">持续更新中 🚀</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800">
          <p className="text-center text-xs text-gray-400 dark:text-gray-500">
            © 2026 AI工具导航 | 收录 AI 工具，助力高效创作 | 如有侵权请联系删除
          </p>
        </div>
      </div>
    </footer>
  )
}
