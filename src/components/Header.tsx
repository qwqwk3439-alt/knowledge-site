'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Header() {
  const [query, setQuery] = useState('')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* 로고 */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-2xl">📚</span>
          <span className="font-bold text-xl text-blue-600 hidden sm:block">지식 도서관</span>
        </Link>

        {/* 검색창 */}
        <form onSubmit={handleSearch} className="flex-1 max-w-xl">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="공식, 개념 검색... (예: 삼각함수, 미분)"
              className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500"
            >
              🔍
            </button>
          </div>
        </form>

        {/* 네비게이션 */}
        <nav className="hidden md:flex items-center gap-4 text-sm">
          <Link href="/math" className="text-gray-600 hover:text-blue-600">수학</Link>
          <Link href="/science" className="text-gray-600 hover:text-blue-600">과학</Link>
          <Link href="/english" className="text-gray-600 hover:text-blue-600">영어</Link>
        </nav>
      </div>
    </header>
  )
}
