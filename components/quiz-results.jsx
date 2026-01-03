"use client"

import { useState } from "react"
import html2canvas from "html2canvas"

export default function QuizResults({ questions, answers, questionTimes, totalTime, onRetakeQuiz, onBackToSelection }) {
  const [expandedQuestion, setExpandedQuestion] = useState(null)

  const calculateResults = () => {
    let correctCount = 0
    let wrongCount = 0
    let unattemptedCount = 0
    let totalMarks = 0
    const detailedResults = []

    questions.forEach((question, index) => {
      const userAnswer = answers[index]
      const isUnattempted = userAnswer === null || userAnswer === undefined
      const isCorrect = userAnswer === question.correctAnswer

      let marksEarned = 0
      if (isUnattempted) {
        unattemptedCount++
        marksEarned = 0
      } else if (isCorrect) {
        correctCount++
        marksEarned = 1 // +1 for correct
        totalMarks += 1
      } else {
        wrongCount++
        marksEarned = -0.25 // -0.25 for wrong
        totalMarks -= 0.25
      }

      detailedResults.push({
        questionNumber: index + 1,
        question: question.question,
        userAnswer: userAnswer || "Unattempted",
        correctAnswer: question.correctAnswer,
        isCorrect,
        isUnattempted,
        timeTaken: questionTimes[index] || 0,
        options: question.options,
        marksEarned, // Added marks earned per question
      })
    })

    return {
      correctCount,
      wrongCount,
      unattemptedCount,
      totalQuestions: questions.length,
      percentage: (correctCount / questions.length) * 100,
      totalMarks: totalMarks, // Allow negative marks to display
      maxMarks: questions.length,
      detailedResults,
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  const handleDownloadScreenshot = () => {
    downloadAsTextFallback(calculateResults(), questions, answers, questionTimes, totalTime)
  }

  const downloadAsTextFallback = (results, questions, answers, questionTimes, totalTime) => {
    const totalSeconds = Math.floor(totalTime / 1000)
    let textContent = "QUIZ RESULTS\n"
    textContent += "=".repeat(50) + "\n\n"
    textContent += `Total Marks: ${results.totalMarks.toFixed(2)} / ${results.maxMarks}\n`
    textContent += `Correct: ${results.correctCount} | Wrong: ${results.wrongCount} | Unattempted: ${results.unattemptedCount}\n`
    textContent += `Total Time: ${formatTime(totalSeconds)}\n`
    textContent += `Percentage: ${results.percentage.toFixed(2)}%\n\n`
    textContent += "=".repeat(50) + "\n"
    textContent += "DETAILED ANALYSIS\n"
    textContent += "=".repeat(50) + "\n\n"

    results.detailedResults.forEach((result) => {
      textContent += `Q${result.questionNumber}: ${result.question}\n`
      textContent += `Your Answer: ${result.userAnswer}\n`
      if (!result.isUnattempted) {
        textContent += `Correct Answer: ${result.correctAnswer}\n`
      }
      textContent += `Marks: ${result.marksEarned > 0 ? "+" : ""}${result.marksEarned}\n`
      textContent += `Time: ${result.timeTaken}s\n`
      textContent += "-".repeat(50) + "\n\n"
    })

    // Prompt for filename
    const defaultFileName = `quiz-results-${new Date().toISOString().slice(0, 10)}.txt`
    const userFileName = window.prompt("Enter filename for the results:", defaultFileName)
    const fileName = userFileName && userFileName.trim() ? userFileName.trim() : defaultFileName

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(textContent))
    element.setAttribute("download", fileName)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const results = calculateResults()
  const totalSeconds = Math.floor(totalTime / 1000)
  const averageTimePerQuestion = Math.floor(totalSeconds / results.totalQuestions)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-3 md:p-4">
      <div className="max-w-4xl mx-auto">
        {/* Results Summary */}
        <div id="results-container" className="bg-white rounded-lg shadow-lg p-4 md:p-8 mb-4 md:mb-6">
          <div className="text-center mb-6 md:mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2 md:mb-4">Quiz Completed!</h1>
            <div
              className={`inline-block ${results.totalMarks < 0 ? "bg-red-600" : "bg-blue-600"} text-white rounded-full px-4 md:px-6 py-2 md:py-3 mb-2 md:mb-4`}
            >
              <p className="text-4xl md:text-5xl font-bold">{results.totalMarks.toFixed(2)}</p>
              <p className="text-xs md:text-sm">Marks ({results.maxMarks} total)</p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
            <div className="bg-green-50 rounded-lg p-3 md:p-4 text-center">
              <p className="text-gray-600 text-xs md:text-sm">Correct Answers</p>
              <p className="text-2xl md:text-3xl font-bold text-green-600">{results.correctCount}</p>
            </div>
            <div className="bg-red-50 rounded-lg p-3 md:p-4 text-center">
              <p className="text-gray-600 text-xs md:text-sm">Wrong Answers</p>
              <p className="text-2xl md:text-3xl font-bold text-red-600">{results.wrongCount}</p>
            </div>
            <div className="bg-yellow-50 rounded-lg p-3 md:p-4 text-center">
              <p className="text-gray-600 text-xs md:text-sm">Unattempted</p>
              <p className="text-2xl md:text-3xl font-bold text-yellow-600">{results.unattemptedCount}</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-3 md:p-4 text-center">
              <p className="text-gray-600 text-xs md:text-sm">Total Time</p>
              <p className="text-lg md:text-2xl font-bold text-blue-600">{formatTime(totalSeconds)}</p>
            </div>
          </div>

          {/* Back to Selection Button */}
          <div className="mb-3 md:mb-4">
            <button
              onClick={onBackToSelection}
              className="w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg transition duration-200 text-sm md:text-base"
            >
              ← Back to Quiz Selection
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <button
              onClick={onRetakeQuiz}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 text-sm md:text-base"
            >
              Retake Quiz
            </button>
            <button
              onClick={handleDownloadScreenshot}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 text-sm md:text-base"
            >
              Download Results
            </button>
          </div>
        </div>

        {/* Detailed Analysis */}
        <div className="bg-white rounded-lg shadow-lg p-4 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">Detailed Analysis</h2>

          {results.detailedResults.map((result) => (
            <div key={result.questionNumber} className="mb-3 md:mb-4 border rounded-lg overflow-hidden">
              <button
                onClick={() =>
                  setExpandedQuestion(expandedQuestion === result.questionNumber ? null : result.questionNumber)
                }
                className="w-full p-3 md:p-4 bg-gray-50 hover:bg-gray-100 flex items-center justify-between transition duration-200 active:bg-gray-200"
              >
                <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
                  <div
                    className={`w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center text-white font-bold text-sm md:text-base flex-shrink-0 ${
                      result.isUnattempted ? "bg-yellow-600" : result.isCorrect ? "bg-green-600" : "bg-red-600"
                    }`}
                  >
                    {result.isUnattempted ? "−" : result.isCorrect ? "✓" : "✗"}
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <p className="font-semibold text-gray-800 text-sm md:text-base truncate">
                      Q{result.questionNumber}: {result.question}
                    </p>
                    <p className="text-xs md:text-sm text-gray-600">
                      Time: {result.timeTaken}s | Marks:
                      <span
                        className={
                          result.marksEarned > 0
                            ? "text-green-600 font-bold"
                            : result.marksEarned < 0
                              ? "text-red-600 font-bold"
                              : "text-yellow-600 font-bold"
                        }
                      >
                        {result.marksEarned > 0 ? " +" : " "}
                        {result.marksEarned}
                      </span>
                    </p>
                  </div>
                </div>
                <span className="text-lg md:text-2xl text-gray-600 flex-shrink-0 ml-2">{expandedQuestion === result.questionNumber ? "−" : "+"}</span>
              </button>

              {expandedQuestion === result.questionNumber && (
                <div className="p-4 md:p-6 bg-white border-t space-y-3 md:space-y-4">
                  <div>
                    <p className="text-xs md:text-sm text-gray-600 mb-2">Your Answer:</p>
                    <div className={`p-2 md:p-3 rounded-lg ${result.isUnattempted ? "bg-yellow-100" : ""}`}>
                      <p
                        className={`font-semibold text-sm md:text-base ${
                          result.isUnattempted
                            ? "text-yellow-600"
                            : result.isCorrect
                              ? "text-green-600"
                              : "text-red-600"
                        }`}
                      >
                        {result.userAnswer}
                      </p>
                    </div>
                  </div>

                  {!result.isUnattempted && (
                    <div>
                      <p className="text-xs md:text-sm text-gray-600 mb-2">Correct Answer:</p>
                      <div className="bg-green-50 p-2 md:p-3 rounded-lg border border-green-200">
                        <p className="font-semibold text-green-700 text-sm md:text-base">{result.correctAnswer}</p>
                      </div>
                    </div>
                  )}

                  {!result.isCorrect && !result.isUnattempted && (
                    <div>
                      <p className="text-xs md:text-sm text-gray-600 mb-2">All Options:</p>
                      <div className="space-y-2">
                        {result.options.map((option, idx) => (
                          <div
                            key={idx}
                            className={`p-2 rounded-lg text-xs md:text-sm ${
                              option === result.correctAnswer
                                ? "bg-green-100 text-green-800 border border-green-300"
                                : option === result.userAnswer
                                  ? "bg-red-100 text-red-800 border border-red-300"
                                  : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {option}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="bg-blue-50 p-2 md:p-3 rounded-lg">
                    <p className="text-xs md:text-sm text-gray-600">Time Spent</p>
                    <p className="text-base md:text-lg font-bold text-blue-600">{result.timeTaken} seconds</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
