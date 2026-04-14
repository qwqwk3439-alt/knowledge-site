import Link from 'next/link'
import type { Metadata } from 'next'
import Formula from '@/components/Formula'

export const metadata: Metadata = {
  title: '삼각함수 기본 공식 정리 | 수학',
  description: 'sin, cos, tan의 정의와 피타고라스 항등식, 상호 관계식 등 삼각함수 기본 공식을 예제와 함께 정리했습니다.',
  keywords: ['삼각함수', '삼각함수공식', 'sin cos tan', '피타고라스', '수학공식'],
}

export default function TrigBasicFormulasPage() {
  return (
    <article className="max-w-3xl mx-auto space-y-10">
      {/* 브레드크럼 */}
      <nav className="flex items-center gap-2 text-sm text-gray-400">
        <Link href="/" className="hover:text-blue-500">홈</Link>
        <span>›</span>
        <Link href="/math" className="hover:text-blue-500">수학</Link>
        <span>›</span>
        <Link href="/math/trigonometry" className="hover:text-blue-500">삼각함수</Link>
        <span>›</span>
        <span className="text-gray-600">기본 공식</span>
      </nav>

      {/* 제목 */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full">수학</span>
          <span className="text-xs text-gray-400">›</span>
          <span className="text-xs text-gray-500">삼각함수</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">삼각함수 기본 공식 정리</h1>
        <p className="text-gray-500">
          sin, cos, tan의 정의부터 피타고라스 항등식, 상호 관계식까지 삼각함수의 핵심 공식을 정리합니다.
        </p>
        <div className="flex items-center gap-3 mt-3 text-xs text-gray-400">
          <span>👁 12,400 조회</span>
          <span>·</span>
          <span>📅 2025.01</span>
        </div>
      </div>

      {/* 목차 */}
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
        <p className="font-semibold text-gray-700 mb-3">📋 목차</p>
        <ol className="space-y-1 text-sm text-blue-600">
          <li><a href="#definition" className="hover:underline">1. 삼각함수의 정의</a></li>
          <li><a href="#pythagorean" className="hover:underline">2. 피타고라스 항등식</a></li>
          <li><a href="#reciprocal" className="hover:underline">3. 역수 관계</a></li>
          <li><a href="#special" className="hover:underline">4. 특수각 값</a></li>
          <li><a href="#examples" className="hover:underline">5. 예제 문제</a></li>
        </ol>
      </div>

      {/* 1. 정의 */}
      <section id="definition">
        <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
          1. 삼각함수의 정의
        </h2>
        <p className="text-gray-600 mb-4">
          단위원(반지름 1인 원) 위의 점을 <strong>(cos θ, sin θ)</strong>로 정의합니다.
          직각삼각형에서 각 θ에 대해 다음과 같이 정의합니다.
        </p>
        <div className="bg-blue-50 rounded-xl p-6 space-y-4">
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-2">사인 (sine)</p>
            <Formula formula="\sin\theta = \frac{\text{대변}}{\text{빗변}}" display />
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-2">코사인 (cosine)</p>
            <Formula formula="\cos\theta = \frac{\text{인접변}}{\text{빗변}}" display />
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-2">탄젠트 (tangent)</p>
            <Formula formula="\tan\theta = \frac{\text{대변}}{\text{인접변}} = \frac{\sin\theta}{\cos\theta}" display />
          </div>
        </div>
      </section>

      {/* 2. 피타고라스 항등식 */}
      <section id="pythagorean">
        <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
          2. 피타고라스 항등식
        </h2>
        <p className="text-gray-600 mb-4">
          가장 중요한 삼각함수 항등식으로, 모든 각 θ에 대해 성립합니다.
        </p>
        <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded-r-xl p-6 space-y-3">
          <Formula formula="\sin^2\theta + \cos^2\theta = 1" display />
          <Formula formula="1 + \tan^2\theta = \sec^2\theta" display />
          <Formula formula="1 + \cot^2\theta = \csc^2\theta" display />
        </div>
        <div className="mt-4 bg-gray-50 rounded-xl p-4">
          <p className="text-sm font-semibold text-gray-700 mb-2">💡 유도 방법</p>
          <p className="text-sm text-gray-600">
            직각삼각형에서 빗변을 c, 대변을 a, 인접변을 b라 하면
            피타고라스 정리 <Formula formula="a^2 + b^2 = c^2" /> 양변을{' '}
            <Formula formula="c^2" /> 으로 나누면 첫 번째 항등식이 도출됩니다.
          </p>
        </div>
      </section>

      {/* 3. 역수 관계 */}
      <section id="reciprocal">
        <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
          3. 역수 관계 (상호 관계)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-200 px-4 py-2 text-left">함수</th>
                <th className="border border-gray-200 px-4 py-2 text-left">역수 함수</th>
                <th className="border border-gray-200 px-4 py-2 text-left">관계식</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\sin\theta" /></td>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\csc\theta" /> (코시컨트)</td>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\sin\theta \cdot \csc\theta = 1" /></td>
              </tr>
              <tr className="bg-gray-50">
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\cos\theta" /></td>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\sec\theta" /> (시컨트)</td>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\cos\theta \cdot \sec\theta = 1" /></td>
              </tr>
              <tr>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\tan\theta" /></td>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\cot\theta" /> (코탄젠트)</td>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\tan\theta \cdot \cot\theta = 1" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. 특수각 */}
      <section id="special">
        <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
          4. 특수각 값
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse text-center">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="border border-blue-500 px-4 py-2">각도 (θ)</th>
                <th className="border border-blue-500 px-4 py-2">0°</th>
                <th className="border border-blue-500 px-4 py-2">30°</th>
                <th className="border border-blue-500 px-4 py-2">45°</th>
                <th className="border border-blue-500 px-4 py-2">60°</th>
                <th className="border border-blue-500 px-4 py-2">90°</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-200 px-4 py-3 font-semibold bg-gray-50">sin θ</td>
                <td className="border border-gray-200 px-4 py-3">0</td>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\frac{1}{2}" /></td>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\frac{\sqrt{2}}{2}" /></td>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\frac{\sqrt{3}}{2}" /></td>
                <td className="border border-gray-200 px-4 py-3">1</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="border border-gray-200 px-4 py-3 font-semibold">cos θ</td>
                <td className="border border-gray-200 px-4 py-3">1</td>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\frac{\sqrt{3}}{2}" /></td>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\frac{\sqrt{2}}{2}" /></td>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\frac{1}{2}" /></td>
                <td className="border border-gray-200 px-4 py-3">0</td>
              </tr>
              <tr>
                <td className="border border-gray-200 px-4 py-3 font-semibold bg-gray-50">tan θ</td>
                <td className="border border-gray-200 px-4 py-3">0</td>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\frac{1}{\sqrt{3}}" /></td>
                <td className="border border-gray-200 px-4 py-3">1</td>
                <td className="border border-gray-200 px-4 py-3"><Formula formula="\sqrt{3}" /></td>
                <td className="border border-gray-200 px-4 py-3">∞</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. 예제 */}
      <section id="examples">
        <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
          5. 예제 문제
        </h2>

        {/* 예제 1 */}
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="bg-gray-700 text-white px-5 py-3 text-sm font-semibold">
              예제 1
            </div>
            <div className="p-5">
              <p className="text-gray-800 mb-4">
                <Formula formula="\sin\theta = \frac{3}{5}" /> 일 때, <Formula formula="\cos\theta" /> 와{' '}
                <Formula formula="\tan\theta" /> 의 값을 구하시오. (단, <Formula formula="0 < \theta < \frac{\pi}{2}" />)
              </p>
              <details className="group">
                <summary className="cursor-pointer text-sm text-blue-600 font-medium flex items-center gap-1">
                  <span className="group-open:hidden">▶ 풀이 보기</span>
                  <span className="hidden group-open:block">▼ 풀이 닫기</span>
                </summary>
                <div className="mt-4 space-y-3 text-sm text-gray-700 bg-blue-50 rounded-lg p-4">
                  <p><strong>풀이</strong></p>
                  <p>피타고라스 항등식을 이용합니다.</p>
                  <Formula formula="\sin^2\theta + \cos^2\theta = 1" display />
                  <Formula formula="\left(\frac{3}{5}\right)^2 + \cos^2\theta = 1" display />
                  <Formula formula="\cos^2\theta = 1 - \frac{9}{25} = \frac{16}{25}" display />
                  <p>
                    <Formula formula="0 < \theta < \frac{\pi}{2}" /> 이므로 <Formula formula="\cos\theta > 0" />
                  </p>
                  <Formula formula="\therefore \cos\theta = \frac{4}{5}" display />
                  <Formula formula="\tan\theta = \frac{\sin\theta}{\cos\theta} = \frac{3/5}{4/5} = \frac{3}{4}" display />
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* 관련 자료 */}
      <section className="bg-gray-50 rounded-xl p-5">
        <p className="font-semibold text-gray-700 mb-3">📌 관련 자료</p>
        <div className="space-y-2">
          <Link href="/math/trigonometry/addition-formulas" className="flex items-center gap-2 text-sm text-blue-600 hover:underline">
            <span>→</span> 삼각함수 덧셈 정리
          </Link>
          <Link href="/math/trigonometry/double-angle" className="flex items-center gap-2 text-sm text-blue-600 hover:underline">
            <span>→</span> 삼각함수 배각·반각 공식
          </Link>
          <Link href="/math/trigonometry/graphs" className="flex items-center gap-2 text-sm text-blue-600 hover:underline">
            <span>→</span> 삼각함수 그래프와 주기
          </Link>
        </div>
      </section>
    </article>
  )
}
