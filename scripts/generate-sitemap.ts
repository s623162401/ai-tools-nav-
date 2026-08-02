import fs from 'fs'
import path from 'path'
import { getAllTools, getAllCategories } from '../lib/tools'

const BASE_URL = 'https://ainav.cn' // 替换为你的实际域名

function generateSitemap() {
  const tools = getAllTools()
  const categories = getAllCategories()

  const urls: string[] = []

  // Home
  urls.push(`${BASE_URL}/`)
  urls.push(`${BASE_URL}/search`)
  urls.push(`${BASE_URL}/submit`)

  // Categories
  categories.forEach(c => {
    urls.push(`${BASE_URL}/categories/${c.slug}`)
  })

  // Tools
  tools.forEach(t => {
    urls.push(`${BASE_URL}/tools/${t.slug}`)
  })

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url}</loc>
    <changefreq>weekly</changefreq>
    <priority>${url === BASE_URL + '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`

  const outDir = path.join(process.cwd(), 'out')
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(process.cwd(), 'public', 'sitemap.xml'), xml)
  console.log('✅ sitemap.xml 生成成功')
}

generateSitemap()
