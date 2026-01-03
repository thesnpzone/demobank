import { useEffect, useRef } from "react"

export default function FormulaRenderer({ text }) {
  const ref = useRef(null)

  useEffect(() => {
    if (ref.current && window.MathJax) {
      window.MathJax.typesetClear([ref.current])
      window.MathJax.typeset([ref.current])
    }
  }, [text])

  return (
    <div ref={ref} className="text-gray-800">
  
          <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4 md:mb-6 leading-relaxed whitespace-pre-line">
            {text}
          </h3>
    </div>
  )
}
