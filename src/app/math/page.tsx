import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '수학 자료 모음',
  description: '수학 공식, 정리, 예제 풀이를 카테고리별로 정리했습니다. 대수, 기하, 미적분, 삼각함수, 확률통계.',
}

const subcategories = [
  { name: '대수', slug: 'algebra', icon: '🔢', description: '방정식, 부등식, 수열', count: 25 },
  { name: '기하', slug: 'geometry', icon: '📐', description: '도형, 벡터, 좌표기하', count: 20 },
  { name: '미적분', slug: 'calculus', icon: '∫', description: '미분, 적분, 극한', count: 30 },
  { name: '삼각함수', slug: 'trigonometry', icon: '📊', description: '삼각비, 삼각함수 공식', count: 18 },
  { name: '확률통계', slug: 'statistics', icon: '🎲', description: '확률, 통계, 조합론', count: 22 },
]

export default function MathPage() {
  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
          <Link href="/" className="hover:text-blue-500">홈</Link>
          <span>›</span>
          <span className="text-gray-600">수학</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">📐 수학</h1>
        <p className="text-gray-500">수학의 모든 공식과 개념을 정리했습니다.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subcategories.map((sub) => (
          <Link key={sub.slug} href={`/math/${sub.slug}`}>
            <div className="bg-white border-2 border-gray-200 hover:border-blue-400 rounded-xl p-5 transition-all">
              <div className="text-3xl mb-3">{sub.icon}</div>
              <h2 className="font-bold text-gray-900 mb-1">{sub.name}</h2>
              <p className="text-sm text-gray-500 mb-2">{sub.description}</p>
              <span className="text-xs text-blue-500">자료 {sub.count}개 →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
