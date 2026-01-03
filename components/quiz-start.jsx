"use client"

export default function QuizStart({ onStartQuiz, onBack, quizName = "Quiz", totalQuestions = 0, duration = 40, subjectName, topicName }) {
  const avgTimePerQuestion = Math.floor((duration * 60) / totalQuestions)

  const formatDuration = (minutes) => {
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60)
      const mins = minutes % 60
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
    }
    return `${minutes} min`
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-4 md:p-8 max-w-2xl w-full mx-2">
        <div className="text-center">
          <h1 className="text-2xl md:text-4xl font-bold text-blue-600 mb-2 md:mb-4">Quiz Master</h1>
          <div className="bg-blue-50 rounded-lg p-4 md:p-6 mb-4 md:mb-6">
            {(subjectName || topicName) && (
              <div className="mb-3 md:mb-4">
                <p className="text-sm text-gray-600">
                  {subjectName && <span className="font-medium">{subjectName}</span>}
                  {subjectName && topicName && <span className="mx-2">•</span>}
                  {topicName && <span className="font-medium">{topicName}</span>}
                </p>
              </div>
            )}
            <h2 className="text-lg md:text-2xl font-semibold text-gray-800 mb-3 md:mb-4">{quizName}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 text-left">
              <div className="bg-white p-3 md:p-4 rounded-lg">
                <p className="text-gray-600 text-xs md:text-sm">Total Questions</p>
                <p className="text-xl md:text-2xl font-bold text-blue-600">{totalQuestions}</p>
              </div>
              <div className="bg-white p-3 md:p-4 rounded-lg">
                <p className="text-gray-600 text-xs md:text-sm">Total Duration</p>
                <p className="text-xl md:text-2xl font-bold text-blue-600">{formatDuration(duration)}</p>
              </div>
              <div className="bg-white p-3 md:p-4 rounded-lg">
                <p className="text-gray-600 text-xs md:text-sm">Question Type</p>
                <p className="text-xl md:text-2xl font-bold text-blue-600">MCQ</p>
              </div>
              <div className="bg-white p-3 md:p-4 rounded-lg">
                <p className="text-gray-600 text-xs md:text-sm">Avg Time/Q</p>
                <p className="text-xl md:text-2xl font-bold text-blue-600">
                  {Math.floor(avgTimePerQuestion / 60)}:{String(avgTimePerQuestion % 60).padStart(2, "0")}
                </p>
              </div>
            </div>
          </div>

          <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6 px-2">
            You will be presented with {totalQuestions} questions. Each question has 4 options with only one correct
            answer. You have {duration} minutes to complete the quiz. Answering questions is optional - you can skip any
            question.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <button
              onClick={onBack}
              className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-4 md:px-6 rounded-lg transition duration-200 text-sm md:text-base"
            >
              ← Back to Quiz Selection
            </button>
            <button
              onClick={onStartQuiz}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 md:px-8 rounded-lg transition duration-200 transform hover:scale-105 text-sm md:text-base"
            >
              Start Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
