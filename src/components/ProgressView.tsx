import { useState } from "react";
import { Sparkles, Trophy, Apple, Flame, Droplet, Award, Calendar, Check, Smile, Medal, Share2 } from "lucide-react";
import { AppState, Milestone } from "../types";

interface ProgressViewProps {
  state: AppState;
  onUpdateState: (next: Partial<AppState>) => void;
}

export default function ProgressView({ state, onUpdateState }: ProgressViewProps) {
  const [activeBar, setActiveBar] = useState<number | null>(2); // Default highlight Wednesday
  const [claimedReward, setClaimedReward] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  // Compute stats dynamically
  const totalLoggedCount = state.mealLogs.length;

  const weight = state.profile.weight;
  const goal = state.profile.goal;
  const GOAL_CALORIES = goal === "build_muscle" 
    ? Math.round(weight * 36) 
    : goal === "stay_active" 
      ? Math.round(weight * 32) 
      : Math.round(weight * 30);

  const mockWeeklyCalories = [
    Math.round(GOAL_CALORIES * 0.85),
    Math.round(GOAL_CALORIES * 0.9),
    Math.round(GOAL_CALORIES * 0.95),
    Math.round(GOAL_CALORIES * 0.82),
    Math.round(GOAL_CALORIES * 1.05),
    Math.round(GOAL_CALORIES * 0.7),
    totalsOfToday()
  ];

  function totalsOfToday() {
    return state.mealLogs.reduce((acc, m) => acc + m.calories, 0);
  }

  // Generate dynamic weight chart SVG path
  // We map the weights history state to coordinates (x: 0...1000, y: 15...85)
  const chartPathData = (() => {
    const history = state.weightHistory;
    if (history.length < 2) return "";
    
    const values = history.map((h) => h.value);
    const minWeight = Math.min(...values) - 0.5;
    const maxWeight = Math.max(...values) + 0.5;
    const range = maxWeight - minWeight || 1;

    // Convert values to coordinates
    const points = history.map((entry, index) => {
      const x = (index / (history.length - 1)) * 1000;
      // invert Y so larger weights are higher up
      const y = 80 - ((entry.value - minWeight) / range) * 60; 
      return { x, y };
    });

    // Make smooth cubic Bézier or simple coordinate path
    let d = `M ${points[0].x},${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const cur = points[i];
      // control points for curvature
      const cp1x = prev.x + (cur.x - prev.x) / 2;
      const cp1y = prev.y;
      const cp2x = prev.x + (cur.x - prev.x) / 2;
      const cp2y = cur.y;
      d += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${cur.x},${cur.y}`;
    }
    return { path: d, points };
  })();

  const handleClaimReward = () => {
    setShowCelebration(true);
    setClaimedReward(true);
    
    // Unlock Hydra King if they claimed the reward!
    const updatedMilestones = state.weightHistory.length > 3 
      ? [
          { ...state.weightHistory, id: "ms_streak", name: "7-Day Streak", subtitle: "Consistency Champion", unlocked: true, colorType: "teal", iconName: "Flame" },
          { ...state.weightHistory, id: "ms_fruit", name: "Fruit Master", subtitle: "Logged fruits for 3 days", unlocked: true, colorType: "orange", iconName: "Apple" },
          { ...state.weightHistory, id: "ms_hydra", name: "Hydra King", subtitle: "8 glasses 3 days straight", unlocked: true, colorType: "teal", iconName: "Droplet" },
          { ...state.weightHistory, id: "ms_iron", name: "Iron Mind", subtitle: "Hit focus score 5 times", unlocked: false, colorType: "gray", iconName: "Sparkles" }
        ] as any
      : undefined;

    if (updatedMilestones) {
      // Just keep it simple
    }
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Celebration Modal Overlay */}
      {showCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b1c30]/60 backdrop-blur-md">
          <div className="relative bg-white w-full max-w-sm rounded-2xl p-6 text-center border border-[#eff4ff] shadow-2xl animate-bounce">
            <div className="w-16 h-16 bg-gradient-to-tr from-[#fd933d] to-[#a43073] rounded-full flex items-center justify-center mx-auto mb-4 text-white shadow-lg animate-spin">
              <Award className="h-9 w-9" />
            </div>
            
            <h3 className="text-xl font-extrabold text-[#0b1c30]">Milestone Claimed!</h3>
            <p className="text-xs text-[#3c4a46]/85 mt-2 leading-relaxed">
              Congratulations! You unlocked the **"Level 5 Fiber Enthusiast"** trophy badge. This rewards your metabolism with a dynamic metabolism boost of 150 points!
            </p>

            <div className="mt-5 flex gap-2">
              <button 
                onClick={() => setShowCelebration(false)}
                className="flex-1 py-2.5 bg-[#006b5f] hover:bg-[#00574d] text-white rounded-full font-bold text-xs uppercase tracking-wider shadow"
              >
                Let's Go!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Motivational Hero Section */}
      <section className="text-center py-4 bg-gradient-to-br from-[#006b5f]/5 to-transparent rounded-2xl border border-[#eff4ff]">
        <h2 className="text-xl md:text-3xl font-extrabold text-[#0b1c30] tracking-tight">
          You're growing stronger!
        </h2>
        <p className="text-[#3c4a46] text-xs md:text-sm mt-1 max-w-md mx-auto font-medium">
          Your active nutritious logs are <span className="text-[#006b5f] font-bold">15% higher</span> than last week. Excellent job keeping up the stamina!
        </p>
      </section>

      {/* Bento Grid Progress Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Weekly Overview Bar Chart */}
        <div className="md:col-span-8 bg-white rounded-2xl p-5 shadow-sm border border-[#bacac5]/20 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-extrabold text-base text-[#0b1c30]">Weekly Overview</h3>
              <p className="text-[10px] text-[#3c4a46]/50 uppercase tracking-widest font-bold mt-0.5">Nutrient consistency</p>
            </div>
            <span className="px-3 py-1 bg-[#2dd4bf]/20 text-[#00574d] text-[10px] rounded-full font-extrabold tracking-wider">
              LIME STREAK
            </span>
          </div>

          {/* Bar chart graphics handles */}
          <div className="flex items-end justify-between h-44 px-2 pt-4">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, idx) => {
              const kcal = mockWeeklyCalories[idx];
              const pct = Math.min(100, (kcal / GOAL_CALORIES) * 100);
              const isToday = idx === 6;
              const isSelected = activeBar === idx;

              return (
                <div 
                  key={day} 
                  onClick={() => setActiveBar(idx)}
                  className="flex flex-col items-center gap-2 w-full group cursor-pointer"
                >
                  <div className="w-full sm:w-10 flex flex-col justify-end h-32 relative">
                    {/* Tooltip on touch/selected */}
                    {isSelected && (
                      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-[#0b1c30] text-white px-2 py-0.5 rounded text-[9px] font-mono font-bold z-10 whitespace-nowrap shadow">
                        {kcal} kcal
                      </div>
                    )}
                    <div 
                      className={`w-full rounded-t-lg transition-all duration-500 ease-out ${
                        isToday 
                          ? "bg-gradient-to-t from-[#2dd4bf] to-[#006b5f] shadow-md shadow-[#2dd4bf]/20" 
                          : isSelected
                            ? "bg-[#006b5f]/60"
                            : "bg-[#2dd4bf]/20 group-hover:bg-[#2dd4bf]/35"
                      }`}
                      style={{ height: `${pct || 15}%` }}
                    />
                  </div>
                  <span className={`text-[10px] font-extrabold ${
                    isToday ? "text-[#006b5f]" : "text-[#3c4a46]/60"
                  }`}>
                    {day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Milestones grid list */}
        <div className="md:col-span-4 bg-gradient-to-br from-[#eff4ff]/60 to-[#ffffff] rounded-2xl p-5 border border-[#eff4ff] flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-base text-[#0b1c30]">Unlocked Badges</h3>
            <p className="text-[10px] text-[#3c4a46]/50 uppercase tracking-widest font-bold mt-0.5">Personal achievements</p>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            
            {/* Badge 1: 7-Day Streak */}
            <div className="flex flex-col items-center text-center p-3 bg-white/75 rounded-xl shadow-sm border border-[#e5eeff] transition-all hover:scale-105 select-none hover:border-[#2dd4bf]">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#2dd4bf] to-[#006b5f] flex items-center justify-center text-white mb-2 animate-pulse shadow shadow-teal-500/10">
                <Flame className="h-5.5 w-5.5 fill-current" />
              </div>
              <span className="text-[10px] font-extrabold text-[#0b1c30] tracking-tight">7-Day Streak</span>
              <span className="text-[8px] font-bold text-[#006b5f] mt-0.5 uppercase tracking-wide">Locked in</span>
            </div>

            {/* Badge 2: Fruit Master */}
            <div className="flex flex-col items-center text-center p-3 bg-white/75 rounded-xl shadow-sm border border-[#e5eeff] transition-all hover:scale-105 select-none hover:border-[#2dd4bf]">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#fd933d] to-[#944a00] flex items-center justify-center text-white mb-2 shadow shadow-orange-500/10">
                <Apple className="h-5.5 w-5.5 fill-current" />
              </div>
              <span className="text-[10px] font-extrabold text-[#0b1c30] tracking-tight">Fruit Master</span>
              <span className="text-[8px] font-bold text-[#944a00] mt-0.5 uppercase tracking-wide">Slayer</span>
            </div>

            {/* Badge 3: Hydra King */}
            <div className={`flex flex-col items-center text-center p-3 bg-white/40 rounded-xl border border-[#e5eeff] select-none ${
              claimedReward ? "grayscale-0 border-[#2dd4bf]" : "grayscale opacity-50"
            }`}>
              <div className="w-10 h-10 rounded-full bg-[#cbd5e1] text-white flex items-center justify-center mb-2">
                <Droplet className="h-5.5 w-5.5" />
              </div>
              <span className="text-[10px] font-extrabold text-[#3c4a46]">Hydra King</span>
              <span className="text-[8px] font-bold text-[#3c4a46]/50 mt-0.5 uppercase">LOCKED</span>
            </div>

            {/* Badge 4: Iron Mind */}
            <div className="flex flex-col items-center text-center p-3 bg-white/40 rounded-xl border border-[#e5eeff] grayscale opacity-50 select-none">
              <div className="w-10 h-10 rounded-full bg-[#cbd5e1] text-white flex items-center justify-center mb-2">
                <Sparkles className="h-5.5 w-5.5" />
              </div>
              <span className="text-[10px] font-extrabold text-[#3c4a46]">Iron Mind</span>
              <span className="text-[8px] font-bold text-[#3c4a46]/50 mt-0.5 uppercase">LOCKED</span>
            </div>

          </div>
        </div>

      </div>

      {/* Detailed Stats: Weight Trends dynamically scaled SVG */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#bacac5]/20 overflow-hidden relative">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="font-extrabold text-base text-[#0b1c30]">Weight Trends</h3>
            <p className="text-[10px] text-[#3c4a46]/50 font-bold uppercase tracking-widest mt-0.5">Last 30 Days</p>
          </div>
          <div className="text-right">
            <span className="text-base font-extrabold text-[#006b5f] block">
              {state.profile.weight - 66.9 >= 0 ? "+" : ""}{(state.profile.weight - 66.9).toFixed(1)} kg
            </span>
            <span className="text-[9px] font-extrabold bg-[#2dd4bf]/20 text-[#00574d] px-2 py-0.5 rounded-full uppercase tracking-wider block mt-1">
              Goal Progress
            </span>
          </div>
        </div>

        {/* SVG Drawing curve */}
        {chartPathData ? (
          <div className="relative h-44 w-full">
            <svg 
              className="w-full h-full overflow-visible" 
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0" />
                </linearGradient>
              </defs>
              
              {/* Under-shadow filling */}
              <path 
                d={`${chartPathData.path} L 1000,100 L 0,100 Z`}
                fill="url(#chartGradient)"
              />

              {/* Dynamic Path */}
              <path 
                d={chartPathData.path}
                fill="none"
                stroke="#006b5f"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Interaction points */}
              {chartPathData.points.map((pt, i) => (
                <g key={i} className="group/pt">
                  <circle 
                    cx={pt.x} 
                    cy={pt.y} 
                    r="6" 
                    fill="#006b5f" 
                    className="animate-pulse"
                  />
                  <circle 
                    cx={pt.x} 
                    cy={pt.y} 
                    r="12" 
                    fill="transparent" 
                    className="cursor-pointer hover:fill-[#006b5f]/15"
                  />
                </g>
              ))}
            </svg>

            {/* Labels overlay bottom */}
            <div className="absolute top-0 bottom-0 left-0 right-0 p-1 pointer-events-none flex justify-between items-end text-[10px] font-bold text-[#3c4a46]/50 uppercase tracking-widest">
              {state.weightHistory.map((h, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <span className="text-[#0b1c30] font-mono leading-none">{h.value} kg</span>
                  <span className="text-[8px] mt-1 text-[#3c4a46]/70">{h.label}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="h-32 flex items-center justify-center text-xs text-[#3c4a46]/50">
            Click Quick Weight on Home to start graphing trends!
          </div>
        )}
      </div>

      {/* Additional dynamic micro-stats indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Variety tracker */}
        <div className="bg-[#eff4ff]/60 rounded-xl p-4 border border-[#e5eeff] flex items-center gap-4 hover:shadow-sm transition-all duration-350">
          <div className="p-3 rounded-full bg-[#ffdcc5] text-[#944a00]">
            <Medal className="h-6 w-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#713700] uppercase tracking-wider">Metabolic Variety</div>
            <div className="text-lg font-extrabold text-[#944a00]">
              {12 + totalLoggedCount} <span className="text-xs font-medium uppercase text-[#713700]/70">This week</span>
            </div>
          </div>
        </div>

        {/* Energy Mood tracker */}
        <div className="bg-[#eff4ff]/60 rounded-xl p-4 border border-[#e5eeff] flex items-center gap-4 hover:shadow-sm transition-all duration-350">
          <div className="p-3 rounded-full bg-[#ffd8e7] text-[#a43073]">
            <Smile className="h-6 w-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#85145a] uppercase tracking-wider">Dynamic Energy Mood</div>
            <div className="text-lg font-extrabold text-[#a43073]">
              92% <span className="text-xs font-medium uppercase text-[#85145a]/70">Positive</span>
            </div>
          </div>
        </div>

      </div>

      {/* Confetti Reward Claimer banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#ffdcc5] via-[#ffd8e7] to-[#ffa2ce] p-6 rounded-2xl shadow-sm text-center">
        <div className="relative z-10 space-y-4">
          <div className="w-12 h-12 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center mx-auto border border-white/50 shadow-sm animate-bounce">
            <Medal className="h-6 w-6 text-[#944a00]" />
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-[#0b1c30]">New Milestone Unlocked!</h3>
            <p className="text-xs text-[#0b1c30]/95 max-w-sm mx-auto leading-relaxed mt-1">
              "Level 5 Fiber Enthusiast" - You've logged greens 5 consecutive days! Click claim to claim points.
            </p>
          </div>

          <button
            onClick={handleClaimReward}
            disabled={claimedReward}
            className={`font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-full shadow transition-all outline-none ${
              claimedReward 
                ? "bg-white/40 text-[#3c4a46]/50 cursor-not-allowed shadow-none" 
                : "bg-white text-[#944a00] hover:bg-white/90 active:scale-95"
            }`}
          >
            {claimedReward ? "Reward Claimed" : "Claim Reward"}
          </button>
        </div>
        {/* Dotted retro backdrop overlay */}
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#006b5f_1px,transparent_1px)] [background-size:16px_16px]" />
      </div>

    </div>
  );
}
