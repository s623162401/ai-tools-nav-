import toolsData from '@/data/tools.json'
import categoriesData from '@/data/categories.json'

export interface Tool {
  slug: string
  name: string
  category: string
  url: string
  logo: string
  description: string
  features: string[]
  pricing: string
  pricingDetail: string
  tags: string[]
  rating: number
  ratingCount: number
  isHot: boolean
  isNew: boolean
  isFree: boolean
  chineseSupport: boolean
  chinaAccessible: boolean
  domesticAlternative?: string
  platforms: string[]
}

export interface Category {
  slug: string
  name: string
  icon: string
  description: string
  keywords: string[]
  order: number
}

export function getAllTools(): Tool[] {
  return toolsData as Tool[]
}

export function getToolBySlug(slug: string): Tool | undefined {
  return (toolsData as Tool[]).find(t => t.slug === slug)
}

export function getToolsByCategory(categorySlug: string): Tool[] {
  return (toolsData as Tool[]).filter(t => t.category === categorySlug)
}

export function getHotTools(limit = 8): Tool[] {
  return (toolsData as Tool[]).filter(t => t.isHot).slice(0, limit)
}

export function getNewTools(limit = 8): Tool[] {
  return (toolsData as Tool[]).filter(t => t.isNew).slice(0, limit)
}

export function getAllCategories(): Category[] {
  return (categoriesData as Category[]).sort((a, b) => a.order - b.order)
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return (categoriesData as Category[]).find(c => c.slug === slug)
}

export function searchTools(query: string): Tool[] {
  const q = query.toLowerCase()
  return (toolsData as Tool[]).filter(t =>
    t.name.toLowerCase().includes(q) ||
    t.description.toLowerCase().includes(q) ||
    t.tags.some(tag => tag.toLowerCase().includes(q)) ||
    t.features.some(f => f.toLowerCase().includes(q))
  )
}

export function getRelatedTools(tool: Tool, limit = 6): Tool[] {
  const sameCat = (toolsData as Tool[]).filter(
    t => t.category === tool.category && t.slug !== tool.slug
  )
  const others = (toolsData as Tool[]).filter(
    t => t.category !== tool.category && t.slug !== tool.slug
  )
  return [...sameCat, ...others].slice(0, limit)
}

export const platformLabels: Record<string, string> = {
  web: '网页',
  ios: 'iOS',
  android: 'Android',
  windows: 'Windows',
  mac: 'Mac',
  linux: 'Linux',
  discord: 'Discord',
  vscode: 'VS Code',
  jetbrains: 'JetBrains',
  wechat: '微信小程序',
  api: 'API',
  xcode: 'Xcode',
  neovim: 'Neovim',
  'chrome-extension': '浏览器插件',
  dingtalk: '钉钉',
  'visual-studio': 'Visual Studio',
}
