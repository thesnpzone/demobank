"use client"

import { useState, useEffect } from "react"
import { subjects } from "@/config/quizzes"

export default function QuizSelector({ onQuizSelect }) {
  const [selectedSubject, setSelectedSubject] = useState(null)
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Subjects are now loaded from config/quizzes.js
    setLoading(false)
  }, [])

  const handleSubjectSelect = (subject) => {
    setSelectedSubject(subject)
    setSelectedTopic(null) // Reset topic selection
  }

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic)
  }

  const handleQuizSelect = async (quiz) => {
    setLoading(true)
    try {
      // Dynamically import the selected quiz file
      const quizModule = await import(`@/data/${quiz.file}`)
      const questions = quizModule.quizQuestions

      onQuizSelect({
        questions,
        quizName: quiz.name,
        duration: quiz.duration || 40, // Default to 40 minutes if not specified
        subjectName: selectedSubject.name,
        topicName: selectedTopic.name
      })
    } catch (error) {
      console.error("Error loading quiz:", error)
      alert("Failed to load the selected quiz. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleBackToSubjects = () => {
    setSelectedSubject(null)
    setSelectedTopic(null)
  }

  const handleBackToTopics = () => {
    setSelectedTopic(null)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading quizzes...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2 md:mb-4">
            {selectedTopic ? `${selectedTopic.name} Quizzes` :
             selectedSubject ? `${selectedSubject.name} Topics` :
             "Choose Your Subject"}
          </h1>
          <p className="text-sm md:text-base text-gray-600 px-2">
            {selectedTopic ? "Select a quiz to begin" :
             selectedSubject ? "Choose a topic to explore" :
             "Select from our available subjects"}
          </p>
        </div>

        {/* Back Button */}
        {(selectedSubject || selectedTopic) && (
          <div className="mb-4">
            <button
              onClick={selectedTopic ? handleBackToTopics : handleBackToSubjects}
              className="flex items-center text-blue-600 hover:text-blue-800 transition duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to {selectedTopic ? "Topics" : "Subjects"}
            </button>
          </div>
        )}

        {/* Subject Selection */}
        {!selectedSubject && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {subjects.map((subject) => (
              <div
                key={subject.id}
                onClick={() => handleSubjectSelect(subject)}
                className="bg-white rounded-lg shadow-lg p-4 md:p-6 cursor-pointer hover:shadow-xl transition duration-200 hover:scale-105 active:scale-95 min-h-[120px] md:min-h-[140px] flex flex-col justify-between"
              >
                <div className="flex items-center">
                  <div className="text-2xl md:text-3xl mr-3 md:mr-4 flex-shrink-0">{subject.icon}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-1 md:mb-2 truncate">{subject.name}</h3>
                    <p className="text-sm md:text-base text-gray-600 mb-1">{subject.description}</p>
                    <p className="text-xs md:text-sm text-gray-500">{subject.topics.length} topics available</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Topic Selection */}
        {selectedSubject && !selectedTopic && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {selectedSubject.topics.map((topic) => (
              <div
                key={topic.id}
                onClick={() => handleTopicSelect(topic)}
                className="bg-white rounded-lg shadow-lg p-4 md:p-6 cursor-pointer hover:shadow-xl transition duration-200 hover:scale-105 active:scale-95 min-h-[120px] md:min-h-[140px] flex flex-col justify-between"
              >
                <div className="flex items-center">
                  <div className="text-2xl md:text-3xl mr-3 md:mr-4 flex-shrink-0">{topic.icon}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-1 md:mb-2 truncate">{topic.name}</h3>
                    <p className="text-sm md:text-base text-gray-600 mb-1">{topic.description}</p>
                    <p className="text-xs md:text-sm text-gray-500">{topic.quizzes.length} quizzes available</p>
                    <p className="text-xs md:text-sm text-gray-500">{topic.quizzes.reduce((sum, quiz) => sum + (quiz.questions || 0), 0)} questions available</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quiz Selection */}
        {selectedSubject && selectedTopic && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {selectedTopic.quizzes.length > 0 ? (
              selectedTopic.quizzes.map((quiz) => (
                <div
                  key={quiz.id}
                  onClick={() => handleQuizSelect(quiz)}
                  className="bg-white rounded-lg shadow-lg p-4 md:p-6 cursor-pointer hover:shadow-xl transition duration-200 hover:scale-105 active:scale-95 min-h-[120px] md:min-h-[140px] flex flex-col justify-between"
                >
                  <div className="flex items-center">
                    <div className="text-2xl md:text-3xl mr-3 md:mr-4 flex-shrink-0">📝</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-1 md:mb-2 truncate">{quiz.name}</h3>
                      <p className="text-xs md:text-sm text-gray-500 mb-1">{quiz.level}</p>
                      <p className="text-sm md:text-base text-gray-600 mb-1">{quiz.questions} questions • {quiz.duration} minutes</p>
                      <p className="text-xs md:text-sm text-gray-500">Click to start this quiz</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-6 text-center col-span-full">
                <div className="text-4xl mb-4">🚧</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Coming Soon</h3>
                <p className="text-gray-600">Quizzes for this topic are being prepared. Check back later!</p>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-6 md:mt-8">
          <p className="text-xs md:text-sm text-gray-500 px-2">
            Want to add a new quiz? Create a new file in the data folder (quiz-questions-*.jsx) and add it to the appropriate topic in config/quizzes.js
          </p>
        </div>
      </div>
    </div>
  )
}