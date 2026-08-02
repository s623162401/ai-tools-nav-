import { useState, useEffect } from 'react'
import Link from 'next/link'
import SearchBar from './SearchBar'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg shadow-sm border-b border-gray-100 dark:border-gray-800'
          : 'bg-white dark:bg-gray-900'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="text-2xl">🤖</span>
          <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
            AI工具导航
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          <Link href="/" className="nav-link">首页</Link>
          <Link href="/search" className="nav-link">全部工具</Link>
          <Link href="/blog" className="nav-link">📝 教程</Link>
          <Link href="/prompts" className="nav-link">🎯 提示词</Link>
        </div>

        {/* Search + Submit */}
        <div className="hidden md:flex items-center gap-3">
          <SearchBar compact />
          <Link
            href="/submit"
            className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-full transition-colors shadow-sm"
          >
            + 提交工具
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-gray-600 dark:text-gray-300"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="菜单"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 px-4 py-4 space-y-3">
          <SearchBar compact />
          <div className="grid grid-cols-3 gap-2 pt-2">
            <Link href="/" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>首页</Link>
            <Link href="/search" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>全部工具</Link>
            <Link href="/blog" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>📝 教程</Link>
            <Link href="/prompts" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>🎯 提示词</Link>
            <Link href="/categories/ai-chat" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>AI对话</Link>
            <Link href="/categories/ai-painting" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>AI绘画</Link>
            <Link href="/categories/ai-video" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>AI视频</Link>
            <Link href="/categories/ai-coding" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>AI编程</Link>
            <Link href="/submit" className="mobile-nav-link bg-primary-50 dark:bg-primary-900/30 text-primary-600" onClick={() => setMenuOpen(false)}>+ 提交工具</Link>
          </div>
        </div>
      )}
    </header>
  )
}
