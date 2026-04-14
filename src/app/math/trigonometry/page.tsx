import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '삼각함수 자료 모음 | 수학',
  description: '삼각함수 공식, 삼각비, 역삼각함수, 덧셈 정리 등 삼각함수 관련 모든 자료를 정리했습니다.',
}

const posts = [
  { title: '삼각함수 기본 공식 정리', slug: 'basic-formulas', summary: 'sin, cos, tan의 정의와 기본 관계식', views: 12400 },
  { title: '삼각함수 덧셈 정리', slug: 'addition-formulas', summary: 'sin(A±B), cos(A±B), tan(A±B) 공식', views: 8200 },
  { title: '삼각함수 배각·반각 공식', slug: 'double-angle', summary: '2배각, 반각 공식 유도 및 예제', views: 6700 },
  { title: '삼각함수 합성', slug: 'composition', summary: 'a·sinθ + b·cosθ 합성 공식', views: 5100 },
  { title: '삼각함수 그래프와 주기', slug: 'graphs', summary: '각 삼각함수의 그래프, 주기, 치역', views: 4800 },
]

export default function TrigonometryPage() {
  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
          <Link href="/" className="hover:text-blue-500">홈</Link>
          <span>›</span>
          <Link href="/math" className="hover:text-blue-500">수학</Link>
          <span>›</span>
          <span className="text-gray-600">삼각함수</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">삼각함수</h1>
        <p className="text-gray-500">삼각함수 관련 공식과 예제를 모아두었습니다.</p>
      </div>

      <div className="space-y-3">
        {posts.map((post) => (
          <Link key={post.slug} href={`/math/trigonometry/${post.slug}`}>
            <div className="bg-white border border-gray-200 hover:border-blue-300 hover:shadow-sm rounded-xl p-5 transition-all flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-gray-900 hover:text-blue-600 mb-1">{post.title}</h2>
                <p className="text-sm text-gray-500">{post.summary}</p>
              </div>
              <span className="text-xs text-gray-400 shrink-0 ml-4">👁 {(post.views/1000).toFixed(1)}k</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
