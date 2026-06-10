import { Menu, Home, Utensils, BarChart2, User } from "lucide-react";
import { Profile } from "../types";

interface NavigationProps {
  currentTab: "home" | "eat" | "progress" | "profile";
  onTabChange: (tab: "home" | "eat" | "progress" | "profile") => void;
  profile: Profile;
  onMenuClick?: () => void;
}

export default function Navigation({ currentTab, onTabChange, profile, onMenuClick }: NavigationProps) {
  return (
    <>
      {/* Top AppBar */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/85 dark:bg-[#ffffff]/85 backdrop-blur-xl border-b border-[#e5eeff]/40 shadow-sm shadow-[#006b5f]/5">
        <div className="flex h-16 items-center justify-between px-4 md:px-8 max-w-7xl mx-auto w-full">
          
          {/* Menu / Brand */}
          <div className="flex items-center gap-3">
            <button 
              onClick={onMenuClick}
              className="p-1 rounded-full text-[#006b5f] hover:bg-[#eff4ff] active:scale-95 transition-all outline-none"
              aria-label="Toggle menu"
            >
              <Menu className="h-6 w-6" />
            </button>
            <h1 
              onClick={() => onTabChange("home")}
              className="font-display-lg text-lg md:text-xl font-extrabold tracking-tight bg-gradient-to-r from-[#006b5f] to-[#944a00] bg-clip-text text-transparent cursor-pointer hover:opacity-90 active:scale-98 transition-all"
            >
              VitalVibe
            </h1>
          </div>

          {/* User Right Image */}
          <div 
            onClick={() => onTabChange("profile")}
            className="flex items-center gap-2 cursor-pointer active:scale-95 transition-all group"
          >
            <span className="hidden sm:inline font-label-md text-xs text-[#3c4a46] group-hover:text-[#006b5f] transition-colors">
              Hi, {profile.name}
            </span>
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#2dd4bf] shadow-sm transform group-hover:rotate-6 transition-all">
              <img 
                src={profile.avatarUrl} 
                alt={`${profile.name}'s Profile`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>
      </header>

      {/* Embedded Navigation bar inside bottom structure (for simple rendering check) */}
      {/* This renders globally, and hides on desktop if desired, but we can display on all screen sizes with nice floating pill styles! */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-t border-[#e5eeff]/40 shadow-[0_-4px_24px_rgba(0,107,95,0.06)] py-2 pb-safe">
        <div className="flex justify-around items-center w-full px-4 max-w-lg mx-auto">
          
          {/* Home */}
          <button
            onClick={() => onTabChange("home")}
            className={`flex flex-col items-center justify-center py-1 px-3.5 rounded-full transition-all duration-300 outline-none ${
              currentTab === "home"
                ? "bg-[#2dd4bf]/20 text-[#00574d] scale-105 font-bold"
                : "text-[#3c4a46]/70 hover:text-[#006b5f]"
            }`}
          >
            <Home className="h-5.5 w-5.5" />
            <span className="text-[10px] uppercase font-bold tracking-wider mt-0.5">Home</span>
          </button>

          {/* Eat */}
          <button
            onClick={() => onTabChange("eat")}
            className={`flex flex-col items-center justify-center py-1 px-3.5 rounded-full transition-all duration-300 outline-none ${
              currentTab === "eat"
                ? "bg-[#2dd4bf]/20 text-[#00574d] scale-105 font-bold"
                : "text-[#3c4a46]/70 hover:text-[#006b5f]"
            }`}
          >
            <Utensils className="h-5.5 w-5.5" />
            <span className="text-[10px] uppercase font-bold tracking-wider mt-0.5">Eat</span>
          </button>

          {/* Progress */}
          <button
            onClick={() => onTabChange("progress")}
            className={`flex flex-col items-center justify-center py-1 px-3.5 rounded-full transition-all duration-300 outline-none ${
              currentTab === "progress"
                ? "bg-[#2dd4bf]/20 text-[#00574d] scale-105 font-bold"
                : "text-[#3c4a46]/70 hover:text-[#006b5f]"
            }`}
          >
            <BarChart2 className="h-5.5 w-5.5" />
            <span className="text-[10px] uppercase font-bold tracking-wider mt-0.5">Stats</span>
          </button>

          {/* Profile */}
          <button
            onClick={() => onTabChange("profile")}
            className={`flex flex-col items-center justify-center py-1 px-3.5 rounded-full transition-all duration-300 outline-none ${
              currentTab === "profile"
                ? "bg-[#2dd4bf]/20 text-[#00574d] scale-105 font-bold"
                : "text-[#3c4a46]/70 hover:text-[#006b5f]"
            }`}
          >
            <User className="h-5.5 w-5.5" />
            <span className="text-[10px] uppercase font-bold tracking-wider mt-0.5">Profile</span>
          </button>

        </div>
      </nav>
    </>
  );
}
