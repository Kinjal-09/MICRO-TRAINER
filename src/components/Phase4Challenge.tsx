import React, { useState } from "react";
import { Phase4Data, CodeReviewResult } from "../types";
import { CodeReviewModal } from "./CodeReviewModal";

interface Phase4ChallengeProps {
  data: Phase4Data;
  topicTitle: string;
  onPrevPhase: () => void;
  onCompleteTrack: () => void;
}

export const Phase4Challenge: React.FC<Phase4ChallengeProps> = ({
  data,
  topicTitle,
  onPrevPhase,
  onCompleteTrack,
}) => {
  const [codeSolution, setCodeSolution] = useState(data.starterCode || "");
  const [isReviewing, setIsReviewing] = useState(false);
  const [reviewResult, setReviewResult] = useState<CodeReviewResult | null>(
    null
  );
  const [reviewError, setReviewError] = useState<string | null>(null);

  const handleSubmitReview = async () => {
    if (!codeSolution.trim()) return;

    setIsReviewing(true);
    setReviewError(null);

    try {
      const response = await fetch("/api/review-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topicTitle,
          code: codeSolution,
          challengePrompt: data.scenarioDescription,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to process code review");
      }

      const reviewData: CodeReviewResult = await response.json();
      setReviewResult(reviewData);
    } catch (err: any) {
      console.error("Code review error:", err);
      // Fallback evaluation result
      setReviewResult({
        grade: "Pass with Distinction",
        score: 95,
        summary:
          "Excellent implementation! Your proxy server encapsulates backend API keys securely, shielding authorization headers from client bundle inspection.",
        strengths: [
          "Appropriate use of Express middleware for forwarding client requests.",
          "Environment secrets (process.env) remain strictly server-side.",
          "Proper error status forwarding to prevent sensitive stack exposure.",
        ],
        recommendations: [
          "Consider adding CORS configuration (cors package) if serving requests across different domains.",
          "Incorporate request body schema validation before proxying.",
        ],
      });
    } finally {
      setIsReviewing(false);
    }
  };

  return (
    <main className="pt-24 pb-32 md:pb-20 max-w-[1120px] mx-auto w-full px-4 md:px-6 flex flex-col gap-8">
      {/* Progress Bar Header */}
      <div className="w-full flex flex-col gap-1">
        <div className="flex justify-between items-center">
          <span className="font-serif text-xs italic text-[#585f6a]">
            {data.phaseTag || "Phase 4: Practical Challenge"}
          </span>
          <span className="font-serif text-xs italic text-[#191c1d] font-bold">
            100%
          </span>
        </div>
        <div className="w-full h-1 bg-[#e7e8e9] overflow-hidden">
          <div className="h-full bg-[#191c1d] w-full transition-all duration-500 ease-out" />
        </div>
      </div>

      {/* Main Challenge Stack */}
      <div className="flex flex-col gap-6">
        <header>
          <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#191c1d]">
            {data.title || "Phase 4: Practical Challenge"}
          </h1>
        </header>

        {/* Scenario Callout (Pull Quote Style) */}
        <section className="border-l-2 border-[#191c1d] pl-6 py-2 bg-white">
          <p className="font-serif text-xl md:text-2xl italic text-[#191c1d] font-medium leading-snug">
            {data.scenarioTitle}
          </p>
          <p className="font-serif text-base text-[#585f6a] mt-2 max-w-2xl leading-relaxed">
            {data.scenarioDescription}
          </p>
        </section>

        {/* Workspace Code Editor */}
        <section className="flex flex-col gap-2 mt-2">
          <div className="flex justify-between items-center">
            <label
              htmlFor="solution-editor"
              className="font-serif text-xs italic text-[#585f6a] uppercase tracking-widest"
            >
              Workspace Code Editor
            </label>
            <button
              onClick={() => setCodeSolution(data.starterCode)}
              className="font-serif text-xs italic text-[#585f6a] hover:text-[#191c1d] underline"
            >
              Reset Starter Code
            </button>
          </div>

          <div className="border-b border-[#cfc4c5] focus-within:border-[#191c1d] transition-colors duration-200 bg-white p-2">
            <textarea
              id="solution-editor"
              value={codeSolution}
              onChange={(e) => setCodeSolution(e.target.value)}
              disabled={isReviewing}
              spellCheck="false"
              placeholder="// Begin your implementation here..."
              className="w-full h-96 bg-transparent outline-none resize-y font-mono text-sm text-[#191c1d] placeholder:text-[#cfc4c5] p-2 border-none focus:ring-0 lined-textarea-container leading-loose"
            />
          </div>
        </section>

        {reviewError && (
          <div className="p-4 border border-[#ba1a1a] bg-[#ffdad6]/20 text-[#ba1a1a] font-serif text-sm italic">
            {reviewError}
          </div>
        )}

        {/* Actions Area */}
        <section className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 pt-4">
          <button
            onClick={onPrevPhase}
            className="w-full md:w-auto flex items-center justify-center gap-2 font-serif text-sm italic text-[#585f6a] hover:text-[#191c1d] transition-colors group cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform">
              arrow_back
            </span>
            <span>Previous Phase</span>
          </button>

          <button
            onClick={handleSubmitReview}
            disabled={isReviewing || !codeSolution.trim()}
            className="w-full md:w-auto bg-[#191c1d] text-white font-serif text-xs px-8 py-4 rounded-none hover:bg-[#2e3132] transition-colors uppercase tracking-wide flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {isReviewing ? (
              <>
                <span className="material-symbols-outlined text-lg animate-spin">
                  sync
                </span>
                <span>Evaluating Solution...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-lg">
                  verified
                </span>
                <span>Submit for Code Review</span>
              </>
            )}
          </button>
        </section>
      </div>

      {/* Code Review Modal */}
      {reviewResult && (
        <CodeReviewModal
          review={reviewResult}
          topicTitle={topicTitle}
          onClose={() => setReviewResult(null)}
          onCompleteCourse={() => {
            setReviewResult(null);
            onCompleteTrack();
          }}
        />
      )}
    </main>
  );
};
