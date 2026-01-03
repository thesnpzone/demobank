"use client";

import { useState, useEffect } from "react";
import FormulaRenderer from "./formula-renderer";

export default function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  totalTime,
  startTime,
  onAnswerSelected,
  onNextQuestion,
  onPreviousQuestion,
  currentQuestionIndex,
  answers,
  onTimeExpired,
}) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [timeSpent, setTimeSpent] = useState(0);
  const [totalTimeLeft, setTotalTimeLeft] = useState(totalTime);
  const [answered, setAnswered] = useState(false);
  const [timeExpired, setTimeExpired] = useState(false);

  useEffect(() => {
    // Check if this question was already answered
    const existingAnswer = answers[currentQuestionIndex];
    if (existingAnswer !== undefined) {
      setSelectedOption(existingAnswer);
      setAnswered(true);
    } else {
      setSelectedOption(null);
      setAnswered(false);
    }
    setTimeSpent(0);
  }, [question, answers, currentQuestionIndex]);

  useEffect(() => {
    const questionStartTime = Date.now();
    const interval = setInterval(() => {
      setTimeSpent(Math.floor((Date.now() - questionStartTime) / 1000));
    }, 100);

    return () => clearInterval(interval);
  }, [question]);

  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, totalTime - elapsed);
      setTotalTimeLeft(remaining);

      if (remaining === 0) {
        // Auto-submit the entire quiz if time runs out
        setTimeExpired(true);
        if (onTimeExpired) {
          onTimeExpired();
        }
      }
    }, 100);

    return () => clearInterval(interval);
  }, [startTime, totalTime, onTimeExpired]);

  const handleSubmit = () => {
    if (!answered || selectedOption !== answers[currentQuestionIndex]) {
      setAnswered(true);
      onAnswerSelected(selectedOption, timeSpent);
    }
    // Always move to next question after submit/skip
    onNextQuestion();
  };

  const handlePreviousQuestion = () => {
    onPreviousQuestion();
  };

  const handleNextQuestion = () => {
    onNextQuestion();
  };

  const handleOptionSelect = (option) => {
    if (selectedOption === option) {
      setSelectedOption(null);
      // If they unselect on a previously answered question, allow re-answering
      if (answered) {
        setAnswered(false);
      }
    } else {
      setSelectedOption(option);
    }
  };

  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`;
    } else {
      return `${minutes}:${seconds.toString().padStart(2, "0")}`;
    }
  };

  const formatSeconds = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, "0")}`;
  };

  const progressPercentage = ((questionNumber - 1) / totalQuestions) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-3 md:p-4 mb-3 md:mb-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 md:mb-4 gap-2">
            <div>
              <p className="text-xs md:text-sm text-gray-600">
                Question {questionNumber} of {totalQuestions}
              </p>
              <p className="text-base md:text-lg font-bold text-blue-600">
                {((questionNumber / totalQuestions) * 100).toFixed(0)}% Complete
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs md:text-sm text-gray-600">
                Total Time Left
              </p>
              <p
                className={`text-lg md:text-2xl font-bold ${
                  totalTimeLeft < 60000
                    ? "text-red-600 animate-pulse"
                    : totalTimeLeft < 300000
                    ? "text-red-600"
                    : "text-blue-600"
                }`}
              >
                {formatTime(totalTimeLeft)}
              </p>
              {totalTimeLeft < 60000 && (
                <p className="text-xs text-red-600 font-semibold animate-pulse">
                  ⚠️ Time Running Out!
                </p>
              )}
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-lg shadow-lg p-4 md:p-8 mb-4">
      

            <FormulaRenderer text={question.question} />

          {/* Options */}
          <div className="space-y-3 mb-4 md:mb-6">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionSelect(option)}
                className={`w-full p-3 md:p-4 text-left rounded-lg border-2 transition duration-200 ${
                  selectedOption === option
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-300 bg-white hover:border-blue-400"
                } cursor-pointer active:scale-95`}
              >
                <div className="flex items-center">
                  <div
                    className={`w-4 h-4 md:w-5 md:h-5 rounded-full border-2 mr-3 md:mr-4 flex items-center justify-center flex-shrink-0 ${
                      selectedOption === option
                        ? "border-blue-600 bg-blue-600"
                        : "border-gray-400"
                    }`}
                  >
                    {selectedOption === option && (
                      <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <span className="text-sm md:text-base text-gray-700 leading-relaxed">
                    {option}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Question Timer */}
          <div className="bg-gray-100 rounded-lg p-3 md:p-4 mb-4 md:mb-6">
            <p className="text-xs md:text-sm text-gray-600">
              Time spent on this question
            </p>
            <p className="text-2xl md:text-3xl font-bold text-blue-600">
              {formatSeconds(timeSpent)}
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-2 md:gap-4">
            <button
              onClick={handlePreviousQuestion}
              disabled={currentQuestionIndex === 0}
              className={`flex-1 py-3 px-3 md:px-4 rounded-lg font-bold transition duration-200 text-sm md:text-base ${
                currentQuestionIndex === 0
                  ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white hover:scale-105 active:scale-95"
              }`}
            >
              ← Previous
            </button>
            <button
              onClick={handleSubmit}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-3 md:px-4 rounded-lg font-bold transition duration-200 hover:scale-105 active:scale-95 text-sm md:text-base"
            >
              {answered
                ? "Next Question"
                : selectedOption === null
                ? "Skip Question"
                : "Submit & Next"}
            </button>
          </div>
        </div>

        {/* Time Expired Overlay */}
        {timeExpired && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 md:p-8 text-center max-w-md mx-4">
              <div className="text-4xl md:text-6xl mb-4">⏰</div>
              <h2 className="text-xl md:text-2xl font-bold text-red-600 mb-2">
                Time's Up!
              </h2>
              <p className="text-gray-600 mb-4">
                Your quiz time has expired. Submitting your answers...
              </p>
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
