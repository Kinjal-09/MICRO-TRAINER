import React, { useState } from "react";
import { Phase3Data } from "../types";

interface Phase3QuizProps {
  data: Phase3Data;
  onNextPhase: () => void;
  onPrevPhase: () => void;
}

export const Phase3Quiz: React.FC<Phase3QuizProps> = ({
  data,
  onNextPhase,
  onPrevPhase,
}) => {
  const questionsList =
    data?.questions && data.questions.length > 0
      ? data.questions
      : [
          {
            id: "default-q1",
            number: "Question 01",
            questionText: "What is the primary role of environment variables?",
            options: [
              {
                id: "a",
                text: "To manage sensitive configurations outside source code.",
                isCorrect: true,
                feedbackTag: "Correct",
              },
              {
                id: "b",
                text: "To style HTML elements with CSS variables.",
                isCorrect: false,
                feedbackTag: "Incorrect",
              },
            ],
            explanation:
              "Environment variables isolate runtime configuration secrets.",
          },
        ];

  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, string>
  >({});

  const question =
    questionsList[currentQuestionIdx] || questionsList[0];
  const selectedOptionId = question ? selectedAnswers[question.id] : undefined;

  const handleSelectOption = (optionId: string) => {
    if (!question) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [question.id]: optionId,
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < questionsList.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      onNextPhase();
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx(currentQuestionIdx - 1);
    } else {
      onPrevPhase();
    }
  };

  // Calculate score summary if on last question or answered all
  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = questionsList.filter((q) => {
    const selected = selectedAnswers[q.id];
    const correctOpt = q.options?.find((o) => o.isCorrect);
    return selected && correctOpt && selected === correctOpt.id;
  }).length;

  return (
    <main className="pt-24 pb-32 md:pb-20 max-w-[720px] mx-auto w-full px-4 md:px-6 flex flex-col min-h-[500px]">
      {/* Progress Indicator */}
      <div className="mb-8 w-full">
        <div className="flex justify-between items-end mb-2">
          <span className="font-serif text-xs italic text-[#585f6a]">
            {data.phaseTag || "Phase 3: Security & Build"}
          </span>
          <span className="font-serif text-xs italic text-[#191c1d] font-bold">
            {Math.round(((currentQuestionIdx + 1) / questionsList.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-[#e7e8e9] h-1 rounded-none overflow-hidden">
          <div
            className="bg-[#191c1d] h-full transition-all duration-500 ease-out"
            style={{
              width: `${((currentQuestionIdx + 1) / questionsList.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Question Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 mb-3 border border-[#cfc4c5] px-3 py-1 bg-[#f3f4f5]">
          <span className="font-serif text-xs italic text-[#585f6a]">
            {question.number || `Question 0${currentQuestionIdx + 1}`}
          </span>
        </div>
        <h2 className="font-serif text-xl sm:text-2xl md:text-3xl italic text-[#191c1d] leading-snug">
          {question.questionText}
        </h2>
      </div>

      {/* Options Form */}
      <form className="flex flex-col gap-3 w-full mb-8">
        {question.options.map((option) => {
          const isSelected = selectedOptionId === option.id;
          const isCorrect = option.isCorrect;

          // Determine visual styling for immediate feedback
          let containerStyle =
            "border-[#cfc4c5] bg-[#f8f9fa] hover:bg-[#f3f4f5]";
          let circleStyle = "border-[#585f6a]";
          let badgeText = option.feedbackTag;

          if (isSelected) {
            if (isCorrect) {
              containerStyle = "border-[#191c1d] bg-[#f3f4f5]";
              circleStyle = "border-[#191c1d] bg-[#191c1d] text-white";
              badgeText = badgeText || "Correct Logic";
            } else {
              containerStyle = "border-[#ba1a1a] bg-[#ffdad6]/20";
              circleStyle = "border-[#ba1a1a] bg-[#ba1a1a] text-white";
              badgeText = badgeText || "Incorrect";
            }
          }

          return (
            <label
              key={option.id}
              onClick={() => handleSelectOption(option.id)}
              className={`relative flex items-center p-4 border transition-colors duration-200 cursor-pointer ${containerStyle}`}
            >
              <input
                type="radio"
                name={`quiz_${question.id}`}
                value={option.id}
                checked={isSelected}
                onChange={() => handleSelectOption(option.id)}
                className="peer sr-only"
              />

              {/* Custom Radio Circle */}
              <div
                className={`w-5 h-5 rounded-full border flex-shrink-0 flex items-center justify-center mr-4 transition-colors ${circleStyle}`}
              >
                {isSelected && (
                  <span className="material-symbols-outlined text-[14px]">
                    {isCorrect ? "check" : "close"}
                  </span>
                )}
              </div>

              {/* Option Text */}
              <div className="flex-grow font-serif text-base text-[#191c1d] leading-normal">
                {option.text}
              </div>

              {/* Feedback annotation badge */}
              {isSelected && badgeText && (
                <div
                  className={`absolute -right-2 -top-3 text-white font-serif text-xs italic px-2 py-0.5 shadow-sm ${
                    isCorrect ? "bg-[#191c1d]" : "bg-[#ba1a1a]"
                  }`}
                >
                  {badgeText}
                </div>
              )}
            </label>
          );
        })}
      </form>

      {/* Explanation when an option is selected */}
      {selectedOptionId && question.explanation && (
        <div className="p-4 border-l-2 border-[#191c1d] bg-[#f3f4f5] font-serif text-sm text-[#4c4546] italic mb-8">
          <span className="font-bold text-[#191c1d]">Explanation: </span>
          {question.explanation}
        </div>
      )}

      {/* Navigation Controls */}
      <div className="flex justify-between items-center mt-auto pt-6 border-t border-[#cfc4c5]">
        <button
          onClick={handlePrevQuestion}
          className="font-serif text-xs italic text-[#585f6a] hover:text-[#191c1d] transition-colors flex items-center gap-1 cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm">
            arrow_back
          </span>
          Previous
        </button>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline font-serif text-xs italic text-[#585f6a]">
            Score: {correctCount}/{answeredCount}
          </span>

          <button
            onClick={handleNextQuestion}
            className="font-serif text-xs text-white bg-[#191c1d] px-6 py-3 hover:bg-[#2e3132] transition-colors flex items-center gap-2 rounded-none cursor-pointer"
          >
            <span>
              {currentQuestionIdx < questionsList.length - 1
                ? "Next Question"
                : "Proceed to Challenge"}
            </span>
            <span className="material-symbols-outlined text-sm">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </main>
  );
};
