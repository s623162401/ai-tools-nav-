import { useState, useCallback } from 'react'
import { useRouter } from 'next/router'

interface SearchBarProps {
  compact?: boolean
  large?: boolean
}

export default function SearchBar({ compact, large }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const router = useRouter()

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      if (query.trim()) {
        router.push(`/search?q=${encodeURIComponent(query.trim())}`)
      }
    },
    [query, router]
  )

  if (compact) {
    return (
      <form onSubmit={handleSearch} className="relative">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="搜索 AI 工具..."
          className="w-44 pl-8 pr-3 py-1.5 text-sm rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
        />
        <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </form>
    )
  }

  return (
    <form onSubmit={handleSearch} className={`relative w-full ${large ? 'max-w-2xl' : 'max-w-xl'} mx-auto`}>
      <div className={`flex items-center bg-white dark:bg-gray-800 rounded-2xl border-2 border-gray-200 dark:border-gray-700 focus-within:border-primary-500 dark:focus-within:border-primary-500 transition-all overflow-hidden ${
        large ? 'shadow-xl' : 'shadow-md'
      }`}>
        <div className="pl-5 pr-3">
          <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="搜索 AI 工具，如 ChatGPT、AI绘画、视频生成..."
          className={`flex-1 py-4 pr-4 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none ${
            large ? 'text-lg' : 'text-base'
          }`}
        />
        <button
          type="submit"
          className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-medium transition-colors"
        >
          搜索
        </button>
      </div>
    </form>
  )
}
