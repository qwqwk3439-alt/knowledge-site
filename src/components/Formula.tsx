'use client'

import { useEffect, useRef } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'

interface FormulaProps {
  formula: string
  display?: boolean // true: 블록 수식, false: 인라인 수식
  className?: string
}

export default function Formula({ formula, display = false, className = '' }: FormulaProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (ref.current) {
      katex.render(formula, ref.current, {
        displayMode: display,
        throwOnError: false,
        errorColor: '#cc0000',
      })
    }
  }, [formula, display])

  return (
    <span
      ref={ref}
      className={`${display ? 'block my-4 overflow-x-auto text-center' : 'inline'} ${className}`}
    />
  )
}
