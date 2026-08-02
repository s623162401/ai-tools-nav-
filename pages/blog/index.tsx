import { GetStaticProps } from 'next'
import Link from 'next/link'
import SEO from '@/components/SEO'
import AdPlacement from '@/components/AdPlacement'
import { getAllBlogPosts } from '@/data/blog-posts'
import type { BlogPost } from '@/data/blog-posts'

interface BlogListProps {
  posts: BlogPost[]
}

export default function BlogList({ posts }: BlogListProps) {
  return (
    <>
      <SEO
        title="AI 教程与技巧 - AI工具导航"
        description="AI 工具安装教程、使用技巧、副业变现指南。零基础也能学会，手把手教你用好 AI。"
        keywords="AI教程,AI安装,AI使用技巧,AI副业,AI变现,Prompt教程"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            📝 AI 教程与技巧
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400">
            从安装到精通，手把手教你用好每一个 AI 工具
          </p>
        </div>

        {/* Post list */}
        <div className="space-y-6">
          {posts.map((post, idx) => (
            <div key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="block group bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-lg transition-all p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl sm:text-5xl flex-shrink-0 hidden sm:block">
                    {post.coverEmoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <span className="px-2.5 py-0.5 text-xs font-medium bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full">
                        {post.category}
                      </span>
                      <span className="text-xs text-gray-400">{post.date}</span>
                      <span className="text-xs text-gray-400">⏱ {post.readTime}</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">
                      {post.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 text-[11px] bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-md">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>

              {/* 每 3 篇文章后插入广告 */}
              {(idx + 1) % 3 === 0 && idx !== posts.length - 1 && (
                <div className="mt-6">
                  <AdPlacement type="in-feed" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Pagination placeholder */}
        <div className="text-center mt-12 pt-8 border-t border-gray-100 dark:border-gray-800">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            📚 更多教程持续更新中，欢迎收藏关注
          </p>
        </div>
      </div>
    </>
  )
}

export const getStaticProps: GetStaticProps<BlogListProps> = async () => {
  return {
    props: {
      posts: getAllBlogPosts(),
    },
  }
}
