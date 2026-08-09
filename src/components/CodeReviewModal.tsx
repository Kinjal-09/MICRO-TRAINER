import React from "react";
import { CodeReviewResult } from "../types";

interface CodeReviewModalProps {
  review: CodeReviewResult;
  onClose: () => void;
  onCompleteCourse: () => void;
  topicTitle: string;
}

export const CodeReviewModal: React.FC<CodeReviewModalProps> = ({
  review,
  onClose,
  onCompleteCourse,
  topicTitle,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-[#f8f9fa] border border-[#191c1d] max-w-2xl w-full p-6 md:p-8 flex flex-col gap-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        {/* Close icon */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#585f6a] hover:text-[#191c1d] p-1"
          title="Close review"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>

        {/* Modal Header */}
        <div className="border-b border-[#cfc4c5] pb-4">
          <span className="font-serif text-xs italic uppercase tracking-widest text-[#585f6a]">
            AI Code Review Report
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold italic text-[#191c1d] mt-1">
            {topicTitle}
          </h2>
        </div>

        {/* Grade Banner */}
        <div className="flex justify-between items-center bg-[#191c1d] text-white p-4">
          <div>
            <span className="font-serif text-xs italic text-[#cfc4c5] uppercase">
              Assessment Outcome
            </span>
            <div className="font-serif text-xl italic font-bold">
              {review.grade}
            </div>
          </div>
          <div className="text-right">
            <span className="font-serif text-3xl font-bold">{review.score}</span>
            <span className="font-serif text-sm text-[#cfc4c5]"> / 100</span>
          </div>
        </div>

        {/* Summary */}
        <div className="font-serif text-base text-[#191c1d] leading-relaxed border-l-2 border-[#191c1d] pl-4 italic bg-[#f3f4f5] py-2">
          {review.summary}
        </div>

        {/* Key Strengths */}
        {review.strengths && review.strengths.length > 0 && (
          <div className="flex flex-col gap-2">
            <h3 className="font-serif text-sm uppercase tracking-wider font-bold italic text-[#191c1d]">
              Key Strengths
            </h3>
            <ul className="space-y-1.5 font-serif text-sm text-[#4c4546]">
              {review.strengths.map((str, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#191c1d] font-bold">✓</span>
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Recommendations */}
        {review.recommendations && review.recommendations.length > 0 && (
          <div className="flex flex-col gap-2">
            <h3 className="font-serif text-sm uppercase tracking-wider font-bold italic text-[#191c1d]">
              Architectural Recommendations
            </h3>
            <ul className="space-y-1.5 font-serif text-sm text-[#4c4546]">
              {review.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#585f6a] font-bold">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-end items-center gap-3 pt-4 border-t border-[#cfc4c5] mt-2">
          <button
            onClick={onClose}
            className="w-full sm:w-auto font-serif text-xs italic text-[#585f6a] border border-[#cfc4c5] px-6 py-3 hover:bg-[#f3f4f5] transition-colors"
          >
            Refine Code
          </button>
          <button
            onClick={onCompleteCourse}
            className="w-full sm:w-auto font-serif text-xs uppercase tracking-wide font-bold text-white bg-[#191c1d] px-8 py-3 hover:bg-[#2e3132] transition-colors flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">
              military_tech
            </span>
            Complete Course
          </button>
        </div>
      </div>
    </div>
  );
};
