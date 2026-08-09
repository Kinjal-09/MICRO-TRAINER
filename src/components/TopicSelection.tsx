import React, { useState } from "react";
import { MicroCourseTrack } from "../types";

interface TopicSelectionProps {
  suggestedTracks: MicroCourseTrack[];
  onSelectTrack: (track: MicroCourseTrack) => void;
  onGenerateCustomTrack: (topic: string) => Promise<void>;
  isGenerating: boolean;
  errorMessage?: string | null;
}

export const TopicSelection: React.FC<TopicSelectionProps> = ({
  suggestedTracks,
  onSelectTrack,
  onGenerateCustomTrack,
  isGenerating,
  errorMessage,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      onGenerateCustomTrack(searchQuery.trim());
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onGenerateCustomTrack(searchQuery.trim());
    }
  };

  // Filter local tracks if user types something matching title/category
  const filteredTracks = suggestedTracks.filter((track) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      track.title.toLowerCase().includes(query) ||
      track.category.toLowerCase().includes(query) ||
      track.subtitle.toLowerCase().includes(query)
    );
  });

  return (
    <div className="pt-24 md:pt-32 pb-32 px-4 md:px-6 max-w-[1120px] mx-auto w-full">
      {/* Search / Intent Hero Section */}
      <section className="max-w-3xl mx-auto mb-12 text-center">
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-[#191c1d] leading-tight">
          What technical topic do you want to learn today?
        </h1>

        <form onSubmit={handleSearchSubmit} className="relative mt-6 max-w-2xl mx-auto">
          <div className="relative">
            <input
              type="text"
              aria-label="Search topics"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isGenerating}
              placeholder="e.g. React Hooks, Docker Basics, SQL Joins..."
              className="w-full bg-transparent border-0 border-b border-[#cfc4c5] focus:border-[#191c1d] focus:ring-0 px-0 py-3 pr-10 font-serif text-lg text-[#191c1d] placeholder:text-[#585f6a] italic transition-colors duration-300 outline-none"
            />
            <button
              type="submit"
              disabled={isGenerating || !searchQuery.trim()}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-[#585f6a] hover:text-[#191c1d] disabled:opacity-40 transition-colors p-1"
              title="Generate customized module"
            >
              <span className="material-symbols-outlined text-2xl">
                {isGenerating ? "sync" : "search"}
              </span>
            </button>
          </div>

          <div className="flex justify-between items-center mt-2">
            <p className="font-serif text-xs text-[#585f6a] italic text-left">
              Press Enter to begin a customized module.
            </p>
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={() => onGenerateCustomTrack(searchQuery.trim())}
                disabled={isGenerating}
                className="font-serif text-xs italic text-[#191c1d] font-bold border-b border-[#191c1d] hover:opacity-80 transition-opacity"
              >
                Generate "{searchQuery.trim()}" Micro-Course →
              </button>
            )}
          </div>
        </form>

        {/* AI Generation Loading State */}
        {isGenerating && (
          <div className="mt-8 p-6 border border-[#cfc4c5] bg-[#f3f4f5] text-left animate-pulse">
            <div className="flex items-center gap-3 mb-2">
              <span className="material-symbols-outlined text-xl text-[#191c1d] animate-spin">
                auto_awesome
              </span>
              <span className="font-serif text-base italic font-bold text-[#191c1d]">
                Crafting 60-Minute Technical Track...
              </span>
            </div>
            <p className="font-serif text-sm text-[#585f6a] italic">
              Structuring Phase 1 Explanation, Phase 2 Code Exercises, Phase 3 Quiz Questions, and Phase 4 Practical Challenge for "{searchQuery}"...
            </p>
          </div>
        )}

        {/* Error Notification */}
        {errorMessage && (
          <div className="mt-4 p-4 border border-[#ba1a1a] bg-[#ffdad6]/20 text-[#ba1a1a] font-serif text-sm italic text-left">
            {errorMessage}
          </div>
        )}
      </section>

      <hr className="border-t border-[#cfc4c5] my-12 max-w-4xl mx-auto" />

      {/* Suggested 1-Hour Tracks Section */}
      <section className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-2">
          <h2 className="font-serif text-2xl font-medium italic text-[#191c1d]">
            Suggested 1-Hour Tracks
          </h2>
          <span className="font-serif text-xs text-[#585f6a] italic">
            Curated based on current industry trends
          </span>
        </div>

        {filteredTracks.length === 0 ? (
          <div className="p-8 border border-[#cfc4c5] text-center bg-[#f3f4f5]">
            <p className="font-serif text-base italic text-[#585f6a]">
              No local track matches "{searchQuery}". Press Enter above to generate a custom 60-minute course!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTracks.map((track, idx) => {
              const numberStr =
                track.numberTag || String(idx + 1).padStart(2, "0");

              return (
                <button
                  key={track.id}
                  onClick={() => onSelectTrack(track)}
                  className="text-left p-4 border border-[#cfc4c5] hover:bg-[#f3f4f5] transition-colors duration-200 group relative overflow-hidden min-h-[160px] flex flex-col justify-between rounded-none cursor-pointer"
                >
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-serif text-xs text-[#585f6a] italic">
                        {numberStr}
                      </span>
                      <span className="material-symbols-outlined text-[#585f6a] opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-sm">
                        arrow_forward
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-medium italic text-[#191c1d] group-hover:underline leading-snug">
                      {track.title}
                    </h3>
                  </div>

                  <div className="mt-4 flex justify-between items-end">
                    <span className="inline-block px-2 py-1 border border-[#cfc4c5] font-serif text-xs italic lowercase text-[#585f6a] bg-white">
                      {track.category}
                    </span>
                    <span className="font-serif text-[11px] text-[#585f6a] italic">
                      60 mins
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
