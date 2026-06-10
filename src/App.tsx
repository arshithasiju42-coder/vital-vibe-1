import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  HelpCircle, 
  Scale, 
  Heart, 
  Flame, 
  Trash2, 
  Clock, 
  RefreshCw, 
  ChevronRight, 
  Plus, 
  Menu, 
  X,
  Trophy
} from "lucide-react";

import { AppState, MealLog } from "./types";
import { DEFAULT_STATE } from "./data";

import Navigation from "./components/Navigation";
import HomeView from "./components/HomeView";
import EatView from "./components/EatView";
import ProgressView from "./components/ProgressView";
import ProfileView from "./components/ProfileView";
import TrackingModal from "./components/TrackingModal";

export default function App() {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem("vitalvibe_active_state");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse stored vitalvibe states.", e);
      }
    }
    return DEFAULT_STATE;
  });

  const [activeTab, setActiveTab] = useState<"home" | "eat" | "progress" | "profile">("home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("vitalvibe_active_state", JSON.stringify(state));
  }, [state]);

  const handleUpdatePartialState = (next: Partial<AppState>) => {
    setState((prev) => ({ ...prev, ...next }));
  };

  const handleAddMealLog = (newMeal: Omit<MealLog, "id">) => {
    const mealWithId: MealLog = {
      ...newMeal,
      id: "meal_" + Date.now() + "_" + Math.floor(Math.random() * 1000)
    };
    setState((prev) => ({
      ...prev,
      mealLogs: [mealWithId, ...prev.mealLogs]
    }));
  };

  const handleResetApplication = () => {
    setState(DEFAULT_STATE);
    setActiveTab("home");
    setIsSidebarOpen(false);
  };

  // Render proper active tab view
  const renderTabView = () => {
    switch (activeTab) {
      case "home":
        return (
          <HomeView
            state={state}
            onUpdateState={handleUpdatePartialState}
            onNavigateToTab={setActiveTab}
            onOpenLogModal={() => setIsLogModalOpen(true)}
          />
        );
      case "eat":
        return (
          <EatView
            state={state}
            onUpdateState={handleUpdatePartialState}
            onAddMeal={handleAddMealLog}
          />
        );
      case "progress":
        return (
          <ProgressView
            state={state}
            onUpdateState={handleUpdatePartialState}
          />
        );
      case "profile":
        return (
          <ProfileView
            state={state}
            onUpdateState={handleUpdatePartialState}
          />
        );
    }
  };

  // Calculate quick sidebar totals
  const totalCaloriesToday = state.mealLogs.reduce((sum, m) => sum + m.calories, 0);

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] font-sans relative">
      
      {/* Sticky Bottom Navigation and Top Header */}
      <Navigation
        currentTab={activeTab}
        onTabChange={setActiveTab}
        profile={state.profile}
        onMenuClick={() => setIsSidebarOpen(true)}
      />

      {/* Slide Navigation Sidebar Drawer Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <div className="fixed inset-0 z-50">
            {/* Backdrop cover */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Sidebar element panel */}
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
              className="absolute top-0 bottom-0 left-0 w-72 bg-white shadow-2xl p-6 flex flex-col justify-between border-r border-[#eff4ff]"
            >
              <div className="space-y-6">
                
                {/* Header title */}
                <div className="flex justify-between items-center pb-4 border-b border-[#e5eeff]">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-[#006b5f] fill-current animate-spin" style={{ animationDuration: "3s" }} />
                    <span className="font-extrabold text-[#0b1c30] text-lg tracking-tight">VitalVibe Companion</span>
                  </div>
                  <button 
                    onClick={() => setIsSidebarOpen(false)}
                    className="p-1 rounded-full text-[#3c4a46]/70 hover:bg-[#eff4ff]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Logged stats brief widget */}
                <div className="p-4 bg-[#eff4ff]/60 rounded-xl space-y-2 border border-[#e5eeff]">
                  <span className="text-[10px] font-extrabold text-[#006b5f] uppercase tracking-wider block">Today's Quick Overview</span>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#3c4a46]/80">Logged Calorie Consumed</span>
                    <span className="text-[#0b1c30] select-all font-mono font-bold">{totalCaloriesToday} kcal</span>
                  </div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#3c4a46]/80">Water Hydration</span>
                    <span className="text-[#006b5f] font-mono font-bold">{state.waterIntake}/8 Glasses</span>
                  </div>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#3c4a46]/80">Current Weight Target</span>
                    <span className="text-[#0b1c30] font-mono font-bold">{state.profile.weight} kg</span>
                  </div>
                </div>

                {/* Sidebar routing menu lists */}
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-bold text-[#3c4a46]/45 uppercase tracking-wider block mb-1">Companion tools</span>
                  {[
                    { tabName: "home" as const, label: "Home Dashboard" },
                    { tabName: "eat" as const, label: "Smart Snack Recommendations" },
                    { tabName: "progress" as const, label: "Metrics & Weight Graph" },
                    { tabName: "profile" as const, label: "Interactive Setup Goals" }
                  ].map((route) => (
                    <button
                      key={route.tabName}
                      onClick={() => {
                        setActiveTab(route.tabName);
                        setIsSidebarOpen(false);
                      }}
                      className={`w-full flex justify-between items-center py-2.5 px-3 rounded-xl text-left text-xs font-bold transition-all ${
                        activeTab === route.tabName
                          ? "bg-[#2dd4bf]/20 text-[#00574d] scale-[1.01]"
                          : "text-[#3c4a46] hover:bg-[#eff4ff]"
                      }`}
                    >
                      <span>{route.label}</span>
                      <ChevronRight className="h-4 w-4 opacity-55" />
                    </button>
                  ))}
                </div>

              </div>

              {/* Developer options & resets */}
              <div className="space-y-3 pt-4 border-t border-[#e5eeff]/80">
                <button
                  onClick={handleResetApplication}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-red-200 hover:bg-red-50 text-red-600 font-bold text-xs select-none transition-all active:scale-[0.98]"
                  title="Wipes custom logs saved and brings back demo state"
                >
                  <RefreshCw className="h-4.5 w-4.5 animate-spin" style={{ animationDuration: "4s" }} />
                  Reset to Default Screens
                </button>
                <div className="text-[9px] text-[#3c4a46]/45 font-bold text-center uppercase tracking-widest">
                  VitalVibe © 2026 Companion
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Arena with transitions */}
      <main className="pt-20 pb-32 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {renderTabView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Floating Action Button for Adding Meals */}
      <motion.button
        onClick={() => setIsLogModalOpen(true)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-24 right-5 md:right-8 z-30 w-14 h-14 rounded-full bg-gradient-to-r from-[#006b5f] to-[#2dd4bf] text-white shadow-xl shadow-[#006b5f]/20 flex items-center justify-center cursor-pointer transition-shadow hover:shadow-2xl border border-white/25 outline-none"
        title="Log a meal today"
      >
        <Plus className="h-8 w-8 stroke-[2.5]" />
      </motion.button>

      {/* Interactive Food and Snack Logging Dialog */}
      <TrackingModal
        isOpen={isLogModalOpen}
        onClose={() => setIsLogModalOpen(false)}
        onAddMeal={handleAddMealLog}
      />

    </div>
  );
}
