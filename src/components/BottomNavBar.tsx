import React from "react";

interface BottomNavBarProps {
  currentPhase: number;
  onSelectPhase: (phase: number) => void;
  isDashboard: boolean;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  currentPhase,
  onSelectPhase,
  isDashboard,
}) => {
  if (!isDashboard) return null;

  const navItems = [
    { phase: 1, label: "explanation", icon: "description" },
    { phase: 2, label: "exercise", icon: "code" },
    { phase: 3, label: "quiz", icon: "checklist" },
    { phase: 4, label: "challenge", icon: "military_tech" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 bg-[#f8f9fa] border-t border-[#cfc4c5] z-50 md:hidden h-16 transition-all duration-200 flat no shadows">
      {navItems.map((item) => {
        const isActive = currentPhase === item.phase;
        return (
          <button
            key={item.phase}
            onClick={() => onSelectPhase(item.phase)}
            className={`flex flex-col items-center justify-center w-1/4 h-full pt-1 pb-1 transition-all duration-200 ${
              isActive
                ? "text-[#191c1d] border-t-2 border-[#191c1d] -mt-[2px]"
                : "text-[#585f6a] hover:text-[#191c1d]"
            }`}
          >
            <span
              className={`material-symbols-outlined text-xl ${
                isActive ? "filled" : ""
              }`}
            >
              {item.icon}
            </span>
            <span
              className={`font-serif text-xs italic lowercase mt-0.5 ${
                isActive ? "font-bold" : ""
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
