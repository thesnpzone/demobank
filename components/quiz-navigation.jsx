"use client"

export default function QuizNavigation({ currentQuestion, totalQuestions }) {
  return (
    <div className="flex justify-between items-center py-4">
      <div>
        <p className="text-sm text-gray-600">Progress</p>
        <p className="text-lg font-semibold text-gray-800">
          {currentQuestion} / {totalQuestions}
        </p>
      </div>
      <div className="w-48 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${(currentQuestion / totalQuestions) * 100}%` }}
        ></div>
      </div>
    </div>
  )
}
