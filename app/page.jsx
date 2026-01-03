"use client"

import { useState, useEffect } from "react"
import QuizSelector from "@/components/quiz-selector"
import QuizStart from "@/components/quiz-start"
import QuizQuestion from "@/components/quiz-question"
import QuizResults from "@/components/quiz-results"

export default function Home() {
  const [currentState, setCurrentState] = useState("select") // Changed from "start" to "select"
  const [selectedQuiz, setSelectedQuiz] = useState(null)
  const [quizData, setQuizData] = useState(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [questionTimes, setQuestionTimes] = useState({})
  const [startTime, setStartTime] = useState(null)

  // Scroll to top when state or question changes
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [currentState, currentQuestionIndex])

  const handleBackToSelection = () => {
    setCurrentState("select")
  }

  const handleQuizSelect = (quizInfo) => {
    setSelectedQuiz(quizInfo)
    setCurrentState("start")
  }

  const handleStartQuiz = () => {
    setCurrentState("quiz")
    setStartTime(Date.now())
    setAnswers({})
    setQuestionTimes({})
    setCurrentQuestionIndex(0)
    setQuizData({
      totalQuestions: selectedQuiz.questions.length,
      totalTime: (selectedQuiz.duration || 40) * 60 * 1000, // Use quiz duration in minutes, default to 40
      questions: selectedQuiz.questions,
    })
  }

  const handleAnswerQuestion = (selectedOption, timeSpent) => {
    const questionId = currentQuestionIndex
    setAnswers({
      ...answers,
      [questionId]: selectedOption,
    })
    setQuestionTimes({
      ...questionTimes,
      [questionId]: timeSpent,
    })
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quizData.totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      // Quiz completed
      const totalTime = Date.now() - startTime
      setCurrentState("results")
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const handleTimeExpired = () => {
    // Mark all unanswered questions as null (unanswered)
    const allAnswers = { ...answers }
    for (let i = 0; i < quizData.totalQuestions; i++) {
      if (allAnswers[i] === undefined) {
        allAnswers[i] = null // Mark as unanswered
      }
    }
    setAnswers(allAnswers)
    
    // Go to results
    setCurrentState("results")
  }

  const handleRetakeQuiz = () => {
    setCurrentState("select")
    setQuizData(null)
    setCurrentQuestionIndex(0)
    setAnswers({})
    setQuestionTimes({})
    setStartTime(null)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {currentState === "select" && <QuizSelector onQuizSelect={handleQuizSelect} />}
      {currentState === "start" && selectedQuiz && (
        <QuizStart
          onStartQuiz={handleStartQuiz}
          onBack={handleBackToSelection}
          quizName={selectedQuiz.quizName}
          totalQuestions={selectedQuiz.questions.length}
          duration={selectedQuiz.duration || 40}
          subjectName={selectedQuiz.subjectName}
          topicName={selectedQuiz.topicName}
        />
      )}
      {currentState === "quiz" && quizData && (
        <QuizQuestion
          question={quizData.questions[currentQuestionIndex]}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={quizData.totalQuestions}
          totalTime={quizData.totalTime}
          startTime={startTime}
          onAnswerSelected={handleAnswerQuestion}
          onNextQuestion={handleNextQuestion}
          onPreviousQuestion={handlePreviousQuestion}
          currentQuestionIndex={currentQuestionIndex}
          answers={answers}
          onTimeExpired={handleTimeExpired}
        />
      )}
      {currentState === "results" && (
        <QuizResults
          questions={quizData?.questions || []}
          answers={answers}
          questionTimes={questionTimes}
          totalTime={Date.now() - startTime}
          onRetakeQuiz={handleRetakeQuiz}
          onBackToSelection={handleBackToSelection}
        />
      )}
    </main>
  )
}
