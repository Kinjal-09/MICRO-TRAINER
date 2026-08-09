import { useState } from "react";
import { MicroCourseTrack } from "./types";
import { FRONTEND_API_SECURITY_TRACK, SUGGESTED_TRACKS } from "./data/defaultCourse";
import { Header } from "./components/Header";
import { BottomNavBar } from "./components/BottomNavBar";
import { TopicSelection } from "./components/TopicSelection";
import { Phase1Explanation } from "./components/Phase1Explanation";
import { Phase2Exercise } from "./components/Phase2Exercise";
import { Phase3Quiz } from "./components/Phase3Quiz";
import { Phase4Challenge } from "./components/Phase4Challenge";

type ViewMode = "selection" | "dashboard";

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>("selection");
  const [tracks, setTracks] = useState<MicroCourseTrack[]>(SUGGESTED_TRACKS);
  const [activeTrack, setActiveTrack] = useState<MicroCourseTrack>(
    FRONTEND_API_SECURITY_TRACK
  );
  const [currentPhase, setCurrentPhase] = useState<number>(1);

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [completedTrackIds, setCompletedTrackIds] = useState<string[]>([]);
  const [completionBanner, setCompletionBanner] = useState<string | null>(null);

  const handleSelectTrack = (track: MicroCourseTrack) => {
    setActiveTrack(track);
    setCurrentPhase(1);
    setViewMode("dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleGenerateCustomTrack = async (topic: string) => {
    setIsGenerating(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/generate-course", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });

      const data = await response.json();

      if (data.course && data.course.phase1) {
        const newTrack: MicroCourseTrack = {
          ...data.course,
          id: `custom-${Date.now()}`,
          numberTag: String(tracks.length + 1).padStart(2, "0"),
          category: data.course.category || "custom",
        };

        setTracks((prev) => [newTrack, ...prev]);
        setActiveTrack(newTrack);
        setCurrentPhase(1);
        setViewMode("dashboard");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (data.fallback) {
        // Fallback to local track
        const matched = tracks.find((t) =>
          t.title.toLowerCase().includes(topic.toLowerCase())
        );
        handleSelectTrack(matched || FRONTEND_API_SECURITY_TRACK);
      } else {
        throw new Error(data.error || "Failed to parse generated course");
      }
    } catch (err: any) {
      console.error("Course generation error:", err);
      setErrorMessage(
        `Unable to generate AI track for "${topic}". Loading default "Frontend API Security" track.`
      );
      handleSelectTrack(FRONTEND_API_SECURITY_TRACK);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectPhase = (phase: number) => {
    setCurrentPhase(phase);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleGoHome = () => {
    setViewMode("selection");
    setCompletionBanner(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCompleteTrack = () => {
    if (!completedTrackIds.includes(activeTrack.id)) {
      setCompletedTrackIds((prev) => [...prev, activeTrack.id]);
    }
    setCompletionBanner(
      `Congratulations! You completed the 1-Hour Micro-Course on "${activeTrack.title}".`
    );
    setViewMode("selection");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#191c1d] flex flex-col font-serif selection:bg-[#191c1d] selection:text-white">
      {/* Navigation Header */}
      <Header
        topicTitle={activeTrack.title}
        currentPhase={currentPhase}
        onSelectPhase={handleSelectPhase}
        onGoHome={handleGoHome}
        isDashboard={viewMode === "dashboard"}
      />

      {/* Course Completion Notification Banner on Topic Selection */}
      {viewMode === "selection" && completionBanner && (
        <div className="pt-20 px-4 max-w-[1120px] mx-auto w-full">
          <div className="p-4 border border-[#191c1d] bg-[#191c1d] text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-xl">military_tech</span>
              <span className="font-serif text-sm italic">{completionBanner}</span>
            </div>
            <button
              onClick={() => setCompletionBanner(null)}
              className="text-[#cfc4c5] hover:text-white"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Screen Views */}
      <main className="flex-grow">
        {viewMode === "selection" ? (
          <TopicSelection
            suggestedTracks={tracks}
            onSelectTrack={handleSelectTrack}
            onGenerateCustomTrack={handleGenerateCustomTrack}
            isGenerating={isGenerating}
            errorMessage={errorMessage}
          />
        ) : (
          <>
            {currentPhase === 1 && (
              <Phase1Explanation
                data={activeTrack.phase1}
                onNext={() => handleSelectPhase(2)}
              />
            )}

            {currentPhase === 2 && (
              <Phase2Exercise
                data={activeTrack.phase2}
                onNextPhase={() => handleSelectPhase(3)}
                onPrevPhase={() => handleSelectPhase(1)}
              />
            )}

            {currentPhase === 3 && (
              <Phase3Quiz
                data={activeTrack.phase3}
                onNextPhase={() => handleSelectPhase(4)}
                onPrevPhase={() => handleSelectPhase(2)}
              />
            )}

            {currentPhase === 4 && (
              <Phase4Challenge
                data={activeTrack.phase4}
                topicTitle={activeTrack.title}
                onPrevPhase={() => handleSelectPhase(3)}
                onCompleteTrack={handleCompleteTrack}
              />
            )}
          </>
        )}
      </main>

      {/* Responsive Bottom App Bar for Mobile Course Navigation */}
      <BottomNavBar
        currentPhase={currentPhase}
        onSelectPhase={handleSelectPhase}
        isDashboard={viewMode === "dashboard"}
      />
    </div>
  );
}
