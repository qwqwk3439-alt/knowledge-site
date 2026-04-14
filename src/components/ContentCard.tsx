import Link from 'next/link'
import { Post } from '@/types'
import { formatViewCount, truncate } from '@/lib/utils'

interface ContentCardProps {
  post: Post
}

export default function ContentCard({ post }: ContentCardProps) {
  const category = post.subcategory?.category
  const subcategory = post.subcategory
  const href = `/${category?.slug}/${subcategory?.slug}/${post.slug}`

  return (
    <Link href={href} className="block group">
      <div className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:shadow-md transition-all duration-200">
        {/* 카테고리 뱃지 */}
        {subcategory && (
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full font-medium">
              {category?.name}
            </span>
            <span className="text-xs text-gray-400">›</span>
            <span className="text-xs text-gray-500">{subcategory.name}</span>
          </div>
        )}

        {/* 제목 */}
        <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2 line-clamp-2">
          {post.title}
        </h3>

        {/* 요약 */}
        {post.summary && (
          <p className="text-sm text-gray-500 line-clamp-2 mb-3">
            {truncate(post.summary, 80)}
          </p>
        )}

        {/* 태그 + 조회수 */}
        <div className="flex items-center justify-between">
          <div className="flex gap-1 flex-wrap">
            {post.tags?.slice(0, 3).map((tag) => (
              <span key={tag} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
          <span className="text-xs text-gray-400">
            👁 {formatViewCount(post.view_count)}
          </span>
        </div>
      </div>
    </Link>
  )
}
