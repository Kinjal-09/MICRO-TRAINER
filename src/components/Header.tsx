import React from "react";

interface HeaderProps {
  topicTitle?: string;
  currentPhase: number; // 1 to 4
  onSelectPhase: (phase: number) => void;
  onGoHome: () => void;
  isDashboard: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentPhase,
  onSelectPhase,
  onGoHome,
  isDashboard,
}) => {
  const progressPercent = isDashboard ? currentPhase * 25 : 0;

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-[#f8f9fa] border-b border-[#cfc4c5] flat no shadows transition-opacity duration-200">
        <div className="flex justify-between items-center px-4 md:px-6 max-w-[1120px] mx-auto h-16">
          {/* Leading Icon & Brand */}
          <div className="flex items-center gap-4">
            <button
              onClick={onGoHome}
              aria-label="Return to Topic Selection"
              className="text-[#191c1d] flex items-center justify-center p-2 hover:bg-[#f3f4f5] transition-colors"
              title="Return to Topics"
            >
              <span className="material-symbols-outlined text-2xl">
                menu_book
              </span>
            </button>
            <button
              onClick={onGoHome}
              className="font-serif text-2xl font-bold italic text-[#191c1d] hover:opacity-80 transition-opacity"
            >
              micro-trainer
            </button>

            {/* Desktop Navigation Cluster (When inside a course) */}
            {isDashboard && (
              <nav className="hidden md:flex gap-6 ml-8">
                {[
                  { phase: 1, label: "explanation" },
                  { phase: 2, label: "exercise" },
                  { phase: 3, label: "quiz" },
                  { phase: 4, label: "challenge" },
                ].map(({ phase, label }) => {
                  const isActive = currentPhase === phase;
                  return (
                    <button
                      key={phase}
                      onClick={() => onSelectPhase(phase)}
                      className={`font-serif text-sm italic lowercase transition-colors ${
                        isActive
                          ? "text-[#191c1d] font-bold border-b-2 border-[#191c1d] pb-1"
                          : "text-[#585f6a] hover:underline"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </nav>
            )}
          </div>

          {/* Trailing Controls */}
          <div className="flex items-center gap-2">
            {isDashboard && (
              <button
                onClick={onGoHome}
                className="hidden sm:inline-flex items-center gap-1 font-serif text-xs italic text-[#585f6a] border border-[#cfc4c5] px-2.5 py-1 hover:bg-[#f3f4f5] transition-colors"
              >
                <span className="material-symbols-outlined text-sm">
                  grid_view
                </span>
                All Tracks
              </button>
            )}
            <button
              aria-label="More options"
              onClick={onGoHome}
              className="text-[#191c1d] p-2 hover:bg-[#f3f4f5] transition-colors"
            >
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
        </div>
      </header>

      {/* Sticky Progress Bar (Visible in Course Dashboard) */}
      {isDashboard && (
        <div className="fixed top-16 w-full z-40 bg-[#f8f9fa] h-1 border-b border-[#cfc4c5]">
          <div
            className="bg-[#191c1d] h-full transition-all duration-500 ease-in-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}
    </>
  );
};
