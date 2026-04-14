import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '지식 도서관 | 무료 학습 자료 모음',
  description: '수학 공식, 과학 개념, 영어 문법 등 학습에 필요한 모든 자료를 무료로 제공합니다.',
}

const categories = [
  {
    name: '수학',
    slug: 'math',
    icon: '📐',
    description: '공식, 정리, 예제 풀이',
    color: 'bg-blue-50 border-blue-200 hover:border-blue-400',
    iconBg: 'bg-blue-100',
    subcategories: ['대수', '기하', '미적분', '삼각함수', '확률통계'],
    count: 120,
  },
  {
    name: '물리',
    slug: 'physics',
    icon: '⚡',
    description: '역학, 전자기학, 열역학',
    color: 'bg-yellow-50 border-yellow-200 hover:border-yellow-400',
    iconBg: 'bg-yellow-100',
    subcategories: ['역학', '전자기학', '열역학', '광학'],
    count: 80,
  },
  {
    name: '화학',
    slug: 'chemistry',
    icon: '🧪',
    description: '원소, 반응식, 유기화학',
    color: 'bg-green-50 border-green-200 hover:border-green-400',
    iconBg: 'bg-green-100',
    subcategories: ['원소주기율표', '화학반응', '유기화학', '산화환원'],
    count: 65,
  },
  {
    name: '영어',
    slug: 'english',
    icon: '🔤',
    description: '문법, 숙어, 불규칙동사',
    color: 'bg-purple-50 border-purple-200 hover:border-purple-400',
    iconBg: 'bg-purple-100',
    subcategories: ['문법', '숙어', '불규칙동사', '독해'],
    count: 90,
  },
]

const popularPosts = [
  { title: '삼각함수 공식 완전 정복', category: '수학', slug: 'math/trigonometry/formulas', views: 12400 },
  { title: '미분 공식 정리표', category: '수학', slug: 'math/calculus/differentiation', views: 9800 },
  { title: '뉴턴의 운동 법칙', category: '물리', slug: 'physics/mechanics/newton-laws', views: 7600 },
  { title: '주기율표 완전 정리', category: '화학', slug: 'chemistry/periodic-table/complete', views: 6200 },
  { title: '불규칙 동사 변화표', category: '영어', slug: 'english/grammar/irregular-verbs', views: 5900 },
]

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* 히어로 섹션 */}
      <section className="text-center py-12 bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="text-5xl mb-4">📚</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">지식 도서관</h1>
        <p className="text-lg text-gray-500 max-w-xl mx-auto">
          수학, 과학, 영어... 공부에 필요한 모든 자료를 무료로 찾아보세요.
        </p>
        <div className="mt-6 flex justify-center gap-3 flex-wrap">
          <span className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-full">📐 수학 공식</span>
          <span className="text-sm bg-yellow-50 text-yellow-600 px-3 py-1 rounded-full">⚡ 물리 개념</span>
          <span className="text-sm bg-green-50 text-green-600 px-3 py-1 rounded-full">🧪 화학 정리</span>
          <span className="text-sm bg-purple-50 text-purple-600 px-3 py-1 rounded-full">🔤 영어 문법</span>
        </div>
      </section>

      {/* 카테고리 그리드 */}
      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-5">과목별 자료</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/${cat.slug}`}>
              <div className={`border-2 rounded-xl p-5 transition-all duration-200 cursor-pointer ${cat.color}`}>
                <div className={`w-12 h-12 ${cat.iconBg} rounded-xl flex items-center justify-center text-2xl mb-3`}>
                  {cat.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-1">{cat.name}</h3>
                <p className="text-sm text-gray-500 mb-3">{cat.description}</p>
                <div className="flex flex-wrap gap-1">
                  {cat.subcategories.slice(0, 3).map((sub) => (
                    <span key={sub} className="text-xs bg-white/70 text-gray-600 px-2 py-0.5 rounded">
                      {sub}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-3">자료 {cat.count}개+</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 인기 자료 */}
      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-5">🔥 인기 자료</h2>
        <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
          {popularPosts.map((post, i) => (
            <Link key={post.slug} href={`/${post.slug}`}>
              <div className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
                <span className={`text-lg font-bold w-6 text-center ${i < 3 ? 'text-blue-500' : 'text-gray-300'}`}>
                  {i + 1}
                </span>
                <div className="flex-1">
                  <p className="font-medium text-gray-800 hover:text-blue-600">{post.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{post.category}</p>
                </div>
                <span className="text-xs text-gray-400">👁 {(post.views / 1000).toFixed(1)}k</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 사이트 소개 */}
      <section className="bg-blue-600 text-white rounded-2xl p-8 text-center">
        <h2 className="text-xl font-bold mb-2">완전 무료 학습 자료</h2>
        <p className="text-blue-100 text-sm max-w-md mx-auto">
          광고 없이 깔끔하게 공부하고 싶다면? 모든 자료는 영구 무료로 제공됩니다.
          북마크해두고 필요할 때 찾아오세요.
        </p>
      </section>
    </div>
  )
}
