import React, { useState } from "react";
import { Dumbbell, Footprints, Utensils, CheckCircle2, ArrowRight, UserCheck, Edit3 } from "lucide-react";
import { AppState, Goal } from "../types";
import { AVATARS } from "../data";

interface ProfileViewProps {
  state: AppState;
  onUpdateState: (next: Partial<AppState>) => void;
}

export default function ProfileView({ state, onUpdateState }: ProfileViewProps) {
  const [name, setName] = useState(state.profile.name);
  const [age, setAge] = useState(state.profile.age);
  const [weight, setWeight] = useState(state.profile.weight);
  const [goal, setGoal] = useState<Goal>(state.profile.goal);
  const [avatarUrl, setAvatarUrl] = useState(state.profile.avatarUrl);
  const [successMsg, setSuccessMsg] = useState("");
  const [showAvatarGrid, setShowAvatarGrid] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Update global state
    const updatedHistory = [...state.weightHistory];
    
    // Check if weight changed and push to history if yes
    if (updatedHistory.length === 0 || updatedHistory[updatedHistory.length - 1].value !== weight) {
      // If last is "Today", update value, otherwise push
      if (updatedHistory.length > 0 && updatedHistory[updatedHistory.length - 1].label === "Today") {
        updatedHistory[updatedHistory.length - 1].value = weight;
      } else {
        updatedHistory.push({ label: "Today", value: weight });
      }
    }

    onUpdateState({
      profile: {
        name,
        age: Number(age) || 17,
        weight: Number(weight) || 64.5,
        goal,
        avatarUrl
      },
      weightHistory: updatedHistory
    });

    setSuccessMsg("Profile optimized successfully! Trackers adapted.");
    setTimeout(() => setSuccessMsg(""), 3500);
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Toast Alert Success */}
      {successMsg && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-[#006b5f] text-white font-label-md text-xs py-3 px-5 rounded-full shadow-xl flex items-center gap-2 animate-bounce border border-[#62fae3]/30">
          <UserCheck className="h-4 w-4 text-[#62fae3]" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Hero Header Section */}
      <section className="text-center md:text-left space-y-1">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#0b1c30]">
          Complete Your Profile
        </h2>
        <p className="text-xs md:text-sm text-[#3c4a46] font-medium">
          Let's personalize your journey to a healthier, more consistent vibe.
        </p>
      </section>

      {/* Profile Setup Form Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#bacac5]/20 hover:scale-[1.005] transition-all duration-300">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Avatar Choice & Basic Data */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            
            {/* Clickable Profile photo preview */}
            <div className="relative group flex-shrink-0">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-[#2dd4bf]/20 relative shadow-sm">
                <img 
                  src={avatarUrl} 
                  alt="Chosen Avatar" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Clicking toggles the choice grid */}
                <div 
                  onClick={() => setShowAvatarGrid(!showAvatarGrid)}
                  className="absolute inset-0 bg-[#006b5f]/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-white"
                >
                  <Edit3 className="h-6 w-6" />
                </div>
              </div>

              {/* Small floating edit badge */}
              <button
                type="button"
                onClick={() => setShowAvatarGrid(!showAvatarGrid)}
                className="absolute -bottom-1 -right-1 bg-[#006b5f] hover:bg-[#00574d] text-white p-2 rounded-full shadow cursor-pointer active:scale-90 transition-transform flex items-center justify-center"
              >
                <Edit3 className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Profile inputs */}
            <div className="flex-1 w-full space-y-4">
              
              <div className="space-y-1">
                <label className="font-label-md text-xs text-[#3c4a46]">Full Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Rivera"
                  className="w-full bg-[#f1f5f9] border-none rounded-xl px-4 py-3 text-sm text-[#0b1c30] outline-none focus:ring-2 focus:ring-[#2dd4bf] transition-all font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-label-md text-xs text-[#3c4a46]">Age</label>
                  <input 
                    type="number" 
                    value={age || ""}
                    onChange={(e) => setAge(Number(e.target.value))}
                    placeholder="24"
                    className="w-full bg-[#f1f5f9] border-none rounded-xl px-4 py-3 text-sm text-[#0b1c30] outline-none focus:ring-2 focus:ring-[#2dd4bf] transition-all font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-md text-xs text-[#3c4a46]">Weight (kg)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    value={weight || ""}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    placeholder="68"
                    className="w-full bg-[#f1f5f9] border-none rounded-xl px-4 py-3 text-sm text-[#0b1c30] outline-none focus:ring-2 focus:ring-[#2dd4bf] transition-all font-semibold"
                  />
                </div>
              </div>

            </div>

          </div>

          {/* Quick Avatar Portrait panel drawer if active */}
          {showAvatarGrid && (
            <div className="p-4 bg-[#eff4ff]/60 rounded-xl border border-[#e5eeff] space-y-2 animate-fade-in">
              <span className="text-xs font-bold text-[#006b5f] uppercase tracking-wider block">
                Select Your Portrait Character Theme:
              </span>
              <div className="grid grid-cols-3 gap-3">
                {AVATARS.map((av) => (
                  <div
                    key={av.id}
                    onClick={() => {
                      setAvatarUrl(av.url);
                      setShowAvatarGrid(false);
                    }}
                    className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all p-1 flex flex-col items-center gap-1 bg-white ${
                      avatarUrl === av.url ? "border-[#006b5f] scale-105" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img 
                      src={av.url} 
                      alt={av.name} 
                      className="w-12 h-12 object-cover rounded-full"
                      referrerPolicy="no-referrer"
                    />
                    <span className="text-[9px] font-bold text-center text-[#3c4a46]" style={{ fontSize: "8px" }}>
                      {av.name.split(" ")[1]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Goal Selector */}
          <div className="space-y-3">
            <h3 className="font-extrabold text-[#0b1c30] text-sm md:text-base">
              What's your primary focus goal?
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              
              {/* Build Muscle */}
              <button
                type="button"
                onClick={() => setGoal("build_muscle")}
                className={`group relative overflow-hidden rounded-2xl bg-white p-5 border-2 transition-all text-left flex flex-col items-start gap-3 w-full outline-none ${
                  goal === "build_muscle"
                    ? "border-[#2dd4bf] ring-1 ring-[#2dd4bf]/20 bg-[#2dd4bf]/5 shadow-sm"
                    : "border-[#bacac5]/15 hover:border-[#2dd4bf]/40 bg-white"
                }`}
              >
                <div className={`p-2.5 rounded-xl transition-colors ${
                  goal === "build_muscle" ? "bg-[#006b5f] text-white" : "bg-[#eff4ff] text-[#006b5f]"
                }`}>
                  <Dumbbell className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-bold text-xs text-[#0b1c30] uppercase tracking-wider">
                    Build Muscle
                  </span>
                  <span className="block text-[11px] text-[#3c4a46]/75 mt-0.5">
                    Focus on strength training, macros, and solid weight gain.
                  </span>
                </div>
                {goal === "build_muscle" && (
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#006b5f] absolute top-4 right-4 fill-white" />
                )}
              </button>

              {/* Stay Active */}
              <button
                type="button"
                onClick={() => setGoal("stay_active")}
                className={`group relative overflow-hidden rounded-2xl bg-white p-5 border-2 transition-all text-left flex flex-col items-start gap-3 w-full outline-none ${
                  goal === "stay_active"
                    ? "border-[#2dd4bf] ring-1 ring-[#2dd4bf]/20 bg-[#2dd4bf]/5 shadow-sm"
                    : "border-[#bacac5]/15 hover:border-[#2dd4bf]/40 bg-white"
                }`}
              >
                <div className={`p-2.5 rounded-xl transition-colors ${
                  goal === "stay_active" ? "bg-[#944a00] text-white" : "bg-[#ffdcc5] text-[#944a00]"
                }`}>
                  <Footprints className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-bold text-xs text-[#0b1c30] uppercase tracking-wider">
                    Stay Active
                  </span>
                  <span className="block text-[11px] text-[#3c4a46]/75 mt-0.5">
                    Maintain joint mobility, daily calorie burn, and general daylight stamina.
                  </span>
                </div>
                {goal === "stay_active" && (
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#006b5f] absolute top-4 right-4 fill-white" />
                )}
              </button>

              {/* Eat Better */}
              <button
                type="button"
                onClick={() => setGoal("eat_better")}
                className={`group relative overflow-hidden rounded-2xl bg-white p-5 border-2 transition-all text-left flex flex-col items-start gap-3 w-full outline-none ${
                  goal === "eat_better"
                    ? "border-[#2dd4bf] ring-1 ring-[#2dd4bf]/20 bg-[#2dd4bf]/5 shadow-sm"
                    : "border-[#bacac5]/15 hover:border-[#2dd4bf]/40 bg-white"
                }`}
              >
                <div className={`p-2.5 rounded-xl transition-colors ${
                  goal === "eat_better" ? "bg-[#a43073] text-white" : "bg-[#ffd8e7] text-[#a43073]"
                }`}>
                  <Utensils className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-bold text-xs text-[#0b1c30] uppercase tracking-wider">
                    Eat Better
                  </span>
                  <span className="block text-[11px] text-[#3c4a46]/75 mt-0.5">
                    Nourish with pristine, non-inflammatory vitamin rich proteins and greens.
                  </span>
                </div>
                {goal === "eat_better" && (
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#006b5f] absolute top-4 right-4 fill-white" />
                )}
              </button>

            </div>
          </div>

          {/* Action Save button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#006b5f] to-[#2dd4bf] hover:shadow-lg hover:shadow-[#00574d]/10 text-white font-bold text-sm py-4 rounded-full active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 outline-none uppercase tracking-wider"
            >
              Update Goals
              <ArrowRight className="h-4 w-4 animate-pulse" />
            </button>
            <p className="text-center text-[10px] text-[#3c4a46]/50 uppercase tracking-widest font-bold mt-3">
              You can personalize these target settings at any hour of the day
            </p>
          </div>

        </form>
      </div>

    </div>
  );
}
