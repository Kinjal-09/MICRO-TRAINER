import React from "react";
import { Phase1Data } from "../types";

interface Phase1ExplanationProps {
  data: Phase1Data;
  onNext: () => void;
}

export const Phase1Explanation: React.FC<Phase1ExplanationProps> = ({
  data,
  onNext,
}) => {
  return (
    <article className="pt-24 pb-32 md:pb-24 px-4 md:px-6 max-w-[800px] mx-auto w-full flex flex-col gap-10">
      {/* Article Header */}
      <header className="flex flex-col gap-3">
        <span className="font-serif text-xs italic lowercase text-[#585f6a] border border-[#cfc4c5] px-2 py-1 self-start bg-white">
          {data.phaseTag || "Phase 01"}
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#191c1d] mt-2 leading-tight">
          {data.title}
        </h1>
        {data.subtitle && (
          <p className="font-serif text-lg text-[#4c4546] italic border-l-2 border-[#191c1d] pl-4 py-1 mt-2 leading-relaxed">
            {data.subtitle}
          </p>
        )}
      </header>

      {/* Sections */}
      <div className="flex flex-col gap-8">
        {(data?.sections && data.sections.length > 0
          ? data.sections
          : [
              {
                heading: "Overview",
                content: "Detailed technical explanation for this micro-course.",
              },
            ]
        ).map((section, idx) => (
          <section key={idx} className="flex flex-col gap-3">
            <h2 className="font-serif text-2xl italic font-medium text-[#191c1d] border-b border-[#cfc4c5] pb-2">
              {section.heading}
            </h2>

            <div className="font-serif text-base text-[#191c1d] leading-relaxed whitespace-pre-line space-y-4">
              {section.content}
            </div>

            {/* Light-theme Code Block */}
            {section.codeSnippet && (
              <div className="bg-[#f3f4f5] border border-[#cfc4c5] p-6 mt-4">
                {section.codeSnippet.filename && (
                  <p className="font-serif text-xs italic text-[#585f6a] mb-3 font-medium">
                    {section.codeSnippet.filename}
                  </p>
                )}
                <pre className="font-mono text-sm text-[#191c1d] overflow-x-auto leading-relaxed bg-white/60 p-4 border border-[#cfc4c5]/60">
                  <code>{section.codeSnippet.code}</code>
                </pre>
                {section.codeSnippet.caption && (
                  <p className="font-serif text-xs text-[#585f6a] italic mt-3 leading-normal border-t border-[#cfc4c5]/40 pt-2">
                    {section.codeSnippet.caption}
                  </p>
                )}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Next Phase Action */}
      <div className="mt-8 pt-8 border-t border-[#cfc4c5] flex justify-end">
        <button
          onClick={onNext}
          className="bg-[#191c1d] text-white font-serif text-sm italic px-8 py-4 flex items-center gap-2 hover:bg-[#2e3132] transition-colors rounded-none cursor-pointer"
        >
          <span>Next Module</span>
          <span className="material-symbols-outlined text-lg">
            arrow_forward
          </span>
        </button>
      </div>
    </article>
  );
};
