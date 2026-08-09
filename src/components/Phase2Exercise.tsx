import React, { useState } from "react";
import { Phase2Data } from "../types";

interface Phase2ExerciseProps {
  data: Phase2Data;
  onNextPhase: () => void;
  onPrevPhase: () => void;
}

export const Phase2Exercise: React.FC<Phase2ExerciseProps> = ({
  data,
  onNextPhase,
  onPrevPhase,
}) => {
  const exercisesList =
    data?.exercises && data.exercises.length > 0
      ? data.exercises
      : [
          {
            id: "default-ex",
            title: "exercise 01/01",
            filename: ".env",
            instructions: "Identify the configuration variable.",
            codeBefore: "CONFIG_KEY=",
            placeholder: "SECRET",
            expectedAnswer: "SECRET",
            codeAfter: "_VALUE",
          },
        ];

  const [exerciseIndex, setExerciseIndex] = useState(0);
  const currentExercise =
    exercisesList[exerciseIndex] || exercisesList[0];

  const [userInput, setUserInput] = useState("");
  const [validationState, setValidationState] = useState<
    "idle" | "correct" | "incorrect"
  >("idle");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(e.target.value);
    setValidationState("idle");
  };

  const checkAnswer = () => {
    const trimmed = userInput.trim();
    const expected = currentExercise.expectedAnswer.trim();

    // Flexible matching for whitespace/quotes
    if (
      trimmed === expected ||
      trimmed.replace(/['"]/g, "") === expected.replace(/['"]/g, "")
    ) {
      setValidationState("correct");
    } else {
      setValidationState("incorrect");
    }
  };

  const handleNextExercise = () => {
    if (validationState !== "correct" && userInput.trim().length > 0) {
      // Validate first
      checkAnswer();
      if (userInput.trim() !== currentExercise.expectedAnswer.trim()) {
        return;
      }
    }

    if (exerciseIndex < exercisesList.length - 1) {
      setExerciseIndex(exerciseIndex + 1);
      setUserInput("");
      setValidationState("idle");
    } else {
      onNextPhase();
    }
  };

  const handlePrevExercise = () => {
    if (exerciseIndex > 0) {
      setExerciseIndex(exerciseIndex - 1);
      setUserInput("");
      setValidationState("idle");
    } else {
      onPrevPhase();
    }
  };

  return (
    <div className="pt-24 pb-32 md:pb-16 px-4 md:px-6 max-w-[1120px] mx-auto w-full flex flex-col md:flex-row gap-8">
      {/* Left Column: Concept Explanation */}
      <section className="flex-1 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-serif text-xs text-[#585f6a] italic">
            {data.phaseTag || "Phase 02"}
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#191c1d]">
            {data.title}
          </h1>
        </div>

        <div className="font-serif text-base text-[#4c4546] flex flex-col gap-4 leading-relaxed">
          <p>{data.description}</p>

          {data.quote && (
            <div className="border-l-2 border-[#191c1d] pl-4 py-2 my-2 bg-[#f3f4f5]">
              <p className="font-serif text-lg italic text-[#191c1d] m-0 leading-normal">
                {data.quote}
              </p>
            </div>
          )}

          <p className="text-sm italic text-[#585f6a]">
            {currentExercise.instructions}
          </p>
        </div>
      </section>

      {/* Right Column: Code Exercise Workspace */}
      <section className="flex-1 flex flex-col border border-[#cfc4c5] bg-white rounded-none">
        {/* Progress Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#cfc4c5] bg-[#f8f9fa]">
          <span className="font-serif text-xs italic text-[#585f6a]">
            {currentExercise.title || `exercise ${exerciseIndex + 1}/${exercisesList.length}`}
          </span>
          <div className="w-1/2 h-1 bg-[#e7e8e9] overflow-hidden">
            <div
              className="h-full bg-[#191c1d] transition-all duration-300"
              style={{
                width: `${((exerciseIndex + 1) / exercisesList.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Code Editor Interactive Container */}
        <div className="flex-1 p-4 md:p-6 flex flex-col gap-6 bg-[#191c1d] text-white font-mono text-sm leading-relaxed overflow-x-auto">
          {/* File 1: Environment / Code Editor */}
          <div className="flex flex-col gap-2">
            <span className="font-serif text-xs text-[#7e7576] italic font-mono">
              {currentExercise.filename}
            </span>
            <div className="bg-[#2e3132] p-4 border border-[#7e7576]/40 leading-loose">
              <pre className="text-[#cfc4c5] whitespace-pre-wrap font-mono">
                {currentExercise.codeBefore}
              </pre>

              {/* Fill in the blank input */}
              <div className="flex flex-wrap items-center my-2 gap-2">
                <input
                  type="text"
                  value={userInput}
                  onChange={handleInputChange}
                  placeholder={currentExercise.placeholder}
                  className={`bg-[#191c1d] text-white border-b ${
                    validationState === "correct"
                      ? "border-green-400 text-green-300"
                      : validationState === "incorrect"
                      ? "border-red-400 text-red-300"
                      : "border-[#cfc4c5] focus:border-white"
                  } focus:ring-0 px-2 py-1 outline-none font-mono text-sm min-w-[180px]`}
                />
                <span className="text-[#e1e3e4]">
                  {currentExercise.codeAfter}
                </span>

                <button
                  onClick={checkAnswer}
                  className="ml-auto font-serif text-xs italic text-white bg-[#585f6a] px-3 py-1 hover:bg-[#7e7576] transition-colors rounded-none"
                >
                  Verify
                </button>
              </div>

              {/* Validation Status message */}
              {validationState === "correct" && (
                <div className="mt-2 text-xs font-serif italic text-green-400 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">check</span>
                  Correct! Environment variable safely isolated.
                </div>
              )}
              {validationState === "incorrect" && (
                <div className="mt-2 text-xs font-serif italic text-red-400 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">close</span>
                  Expected "{currentExercise.expectedAnswer}". Prefix with VITE_ exposes keys to client browser!
                </div>
              )}
            </div>
          </div>

          {/* Code snippet behavior output */}
          {currentExercise.mainJsSnippet && (
            <div className="pt-4 border-t border-[#7e7576]/40 flex flex-col gap-2">
              <span className="font-serif text-xs text-[#7e7576] italic font-mono">
                main.js runtime output
              </span>
              <pre className="text-[#cfc4c5] font-mono text-xs leading-relaxed bg-[#2e3132]/60 p-3 border border-[#7e7576]/20 whitespace-pre-wrap">
                {currentExercise.mainJsSnippet}
              </pre>
            </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="flex justify-between items-center p-4 border-t border-[#cfc4c5] bg-[#f8f9fa]">
          <button
            onClick={handlePrevExercise}
            className="font-serif text-xs italic text-[#585f6a] hover:text-[#191c1d] transition-colors border border-[#cfc4c5] hover:border-[#191c1d] px-4 py-2 bg-transparent flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">
              arrow_back
            </span>
            Previous
          </button>

          <button
            onClick={handleNextExercise}
            className="font-serif text-xs italic text-white bg-[#191c1d] px-6 py-2 hover:bg-[#2e3132] transition-colors flex items-center gap-2 cursor-pointer"
          >
            <span>
              {exerciseIndex < exercisesList.length - 1
                ? "Next Exercise"
                : "Next Phase"}
            </span>
            <span className="material-symbols-outlined text-sm">
              arrow_forward
            </span>
          </button>
        </div>
      </section>
    </div>
  );
};
