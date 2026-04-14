import type { Metadata } from 'next'
import { Noto_Sans_KR } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'

const notoSansKR = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: '지식 도서관 | 무료 학습 자료 모음',
    template: '%s | 지식 도서관',
  },
  description: '수학 공식, 과학 개념, 영어 문법 등 학습에 필요한 모든 자료를 무료로 제공하는 온라인 도서관입니다.',
  keywords: ['수학공식', '학습자료', '무료공부', '공식정리', '개념정리', '수험생'],
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: '지식 도서관',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className={`${notoSansKR.className} bg-gray-50 min-h-screen`}>
        <Header />
        <main className="max-w-6xl mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="border-t border-gray-200 mt-16 py-8 text-center text-sm text-gray-400">
          <p>© 2025 지식 도서관 — 무료로 배우는 즐거움</p>
        </footer>
      </body>
    </html>
  )
}
