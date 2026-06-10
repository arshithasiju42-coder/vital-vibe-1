import React, { useState, useMemo } from "react";
import { Scale, TrendingDown, Lightbulb, HeartPulse, Timer, Flame, Trophy, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { AppState, MealLog } from "../types";
import { TEEN_HEALTH_HACKS } from "../data";

interface HomeViewProps {
  state: AppState;
  onUpdateState: (next: Partial<AppState>) => void;
  onNavigateToTab: (tab: "home" | "eat" | "progress" | "profile") => void;
  onOpenLogModal: () => void;
}

export default function HomeView({ state, onUpdateState, onNavigateToTab, onOpenLogModal }: HomeViewProps) {
  const [tipIndex, setTipIndex] = useState(0);
  const [showWeightInput, setShowWeightInput] = useState(false);
  const [tempWeight, setTempWeight] = useState(state.profile.weight.toString());

  // Compute daily consumption
  const totals = useMemo(() => {
    return state.mealLogs.reduce(
      (acc, meal) => {
        acc.calories += meal.calories;
        acc.protein += meal.protein;
        acc.carbs += meal.carbs;
        acc.fats += meal.fats;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fats: 0 }
    );
  }, [state.mealLogs]);

  const weight = state.profile.weight;
  const goal = state.profile.goal;

  const GOAL_CALORIES = useMemo(() => {
    if (goal === "build_muscle") return Math.round(weight * 36);
    if (goal === "stay_active") return Math.round(weight * 32);
    return Math.round(weight * 30);
  }, [weight, goal]);

  const GOAL_PROTEIN = useMemo(() => {
    if (goal === "build_muscle") return Math.round(weight * 2.1);
    if (goal === "stay_active") return Math.round(weight * 1.6);
    return Math.round(weight * 1.8);
  }, [weight, goal]);

  const GOAL_FATS = useMemo(() => {
    return Math.round((GOAL_CALORIES * 0.25) / 9);
  }, [GOAL_CALORIES]);

  const GOAL_CARBS = useMemo(() => {
    return Math.round((GOAL_CALORIES - (GOAL_PROTEIN * 4) - (GOAL_FATS * 9)) / 4);
  }, [GOAL_CALORIES, GOAL_PROTEIN, GOAL_FATS]);

  const kcalLeft = Math.max(0, GOAL_CALORIES - totals.calories);
  const pctUsed = Math.min(100, (totals.calories / GOAL_CALORIES) * 100);
  const pctLeft = 100 - pctUsed;

  // Circular progress properties
  const radius = 80;
  const circumference = 2 * Math.PI * radius; // ~502.65
  const strokeDashoffset = circumference - (pctUsed / 100) * circumference;

  const currentTip = TEEN_HEALTH_HACKS[tipIndex];

  const handleNextTip = () => {
    setTipIndex((prev) => (prev + 1) % TEEN_HEALTH_HACKS.length);
  };

  const handleWeightSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(tempWeight);
    if (!isNaN(parsed) && parsed > 0) {
      const updatedHistory = [...state.weightHistory];
      // If today is last, update it, else push
      if (updatedHistory.length > 0 && updatedHistory[updatedHistory.length - 1].label === "Today") {
        updatedHistory[updatedHistory.length - 1].value = parsed;
      } else {
        updatedHistory.push({ label: "Today", value: parsed });
      }
      onUpdateState({
        profile: { ...state.profile, weight: parsed },
        weightHistory: updatedHistory,
      });
      setShowWeightInput(false);
    }
  };

  const handleDeleteMeal = (id: string) => {
    const updatedMeals = state.mealLogs.filter((m) => m.id !== id);
    onUpdateState({ mealLogs: updatedMeals });
  };

  const handleAdjustWater = (diff: number) => {
    const newIntake = Math.min(8, Math.max(0, state.waterIntake + diff));
    onUpdateState({ waterIntake: newIntake });
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Greeting Section */}
      <section className="flex flex-col gap-1 transition-all duration-300">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#0b1c30]">
          Hi, {state.profile.name}! Ready to fuel up?
        </h2>
        <p className="text-[#3c4a46]/80 text-sm md:text-base font-medium">
          {pctLeft > 0 ? (
            <>
              You're <span className="text-[#006b5f] font-bold">{Math.round(pctLeft)}%</span> away from your energy goal today. Let's crush it!
            </>
          ) : (
            <>
              🎉 Energy goal reached! Excellent fuel logs today!
            </>
          )}
        </p>
      </section>

      {/* Bento Grid Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Daily Progress Card */}
        <div className="md:col-span-7 bg-white rounded-2xl p-6 shadow-sm shadow-[#006b5f]/5 border border-[#bacac5]/20 relative overflow-hidden group">
          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
            
            {/* Circular Progress Ring */}
            <div className="relative w-48 h-48 flex-shrink-0 animate-fade-in">
              <svg className="w-full h-full transform -rotate-90">
                <circle 
                  className="text-[#d3e4fe]/40 stroke-current" 
                  cx="96" 
                  cy="96" 
                  fill="transparent" 
                  r={radius} 
                  strokeWidth="11"
                />
                <circle 
                  className="text-[#006b5f] stroke-current transition-all duration-500 ease-out" 
                  cx="96" 
                  cy="96" 
                  fill="transparent" 
                  r={radius} 
                  strokeLinecap="round" 
                  strokeWidth="12" 
                  style={{
                    strokeDasharray: circumference,
                    strokeDashoffset: strokeDashoffset
                  }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-extrabold text-[#0b1c30] tracking-tight">
                  {kcalLeft.toLocaleString()}
                </span>
                <span className="text-xs uppercase tracking-widest font-bold text-[#3c4a46]/70 mt-0.5">
                  kcal left
                </span>
              </div>
            </div>

            {/* Macros track stats */}
            <div className="flex-1 space-y-4 w-full">
              <div>
                <h3 className="text-lg font-bold text-[#0b1c30]">Today's Balance</h3>
                <p className="text-xs text-[#006b5f] font-semibold">Target macros optimized for your {weight} kg weight & goals</p>
              </div>
              
              <div className="space-y-3">
                {/* Protein Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#3c4a46]">Protein</span>
                    <span className="text-[#0b1c30]">{totals.protein}/{GOAL_PROTEIN}g</span>
                  </div>
                  <div className="h-2 w-full bg-[#d3e4fe]/40 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#2dd4bf] to-[#006b5f] rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (totals.protein / GOAL_PROTEIN) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Carbs Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#3c4a46]">Carbs</span>
                    <span className="text-[#0b1c30]">{totals.carbs}/{GOAL_CARBS}g</span>
                  </div>
                  <div className="h-2 w-full bg-[#d3e4fe]/40 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#fd933d] to-[#a43073] rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (totals.carbs / GOAL_CARBS) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Fats Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#3c4a46]">Fats</span>
                    <span className="text-[#0b1c30]">{totals.fats}/{GOAL_FATS}g</span>
                  </div>
                  <div className="h-2 w-full bg-[#d3e4fe]/40 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#ffa2ce] rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (totals.fats / GOAL_FATS) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
          {/* Decorative blur */}
          <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-[#2dd4bf]/5 blur-2xl rounded-full" />
        </div>

        {/* Quick Stats & Tip */}
        <div className="md:col-span-5 flex flex-col gap-6">
          
          {/* Weight Tracker Widget (Clickable) */}
          <div 
            onClick={() => {
              setTempWeight(state.profile.weight.toString());
              setShowWeightInput(!showWeightInput);
            }}
            className="bg-[#2dd4bf]/15 hover:bg-[#2dd4bf]/25 rounded-2xl p-5 flex items-center justify-between transition-all duration-300 cursor-pointer border border-[#2dd4bf]/20 group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#006b5f] rounded-xl flex items-center justify-center shadow-md shadow-[#006b5f]/15 group-hover:scale-105 transition-transform">
                <Scale className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#00574d] uppercase tracking-wider">Current Weight</p>
                {showWeightInput ? (
                  <form onSubmit={handleWeightSubmit} onClick={(e) => e.stopPropagation()} className="flex items-center gap-2 mt-1">
                    <input 
                      type="number" 
                      step="0.1"
                      value={tempWeight} 
                      onChange={(e) => setTempWeight(e.target.value)}
                      className="w-20 bg-white border border-[#bacac5] rounded px-1.5 py-0.5 text-xs font-bold text-[#0b1c30]" 
                      autoFocus
                    />
                    <button type="submit" className="bg-[#006b5f] text-white px-2 py-0.5 rounded text-[10px] font-bold">Save</button>
                  </form>
                ) : (
                  <p className="font-extrabold text-xl text-[#0b1c30] mt-0.5">
                    {state.profile.weight} <span className="text-xs font-medium">kg</span>
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-col items-end text-right">
              <span className="text-[#006b5f] font-bold flex items-center gap-0.5 text-xs bg-white px-2 py-0.5 rounded-full border border-[#2dd4bf]/10">
                <TrendingDown className="h-3 w-3" /> 0.5kg
              </span>
              <span className="text-[10px] font-bold text-[#3c4a46]/50 mt-1 uppercase tracking-wider">this week</span>
            </div>
          </div>

          {/* Health Tip Card Carousel */}
          <div className="flex-1 bg-gradient-to-br from-[#fd933d] to-[#a43073] rounded-2xl p-5 relative overflow-hidden text-white shadow-lg shadow-orange-500/10 flex flex-col justify-between group">
            <div className="relative z-10 space-y-2">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-yellow-300 fill-yellow-300 animate-bounce" />
                <span className="text-[10px] uppercase font-extrabold tracking-widest opacity-85 text-white/90">
                  {currentTip.tag}
                </span>
              </div>
              <h4 className="font-extrabold text-[#ffffff] text-lg leading-snug">
                {currentTip.title}
              </h4>
              <p className="text-xs text-white/90 leading-relaxed font-medium">
                {currentTip.body}
              </p>
            </div>
            
            <div className="relative z-10 flex items-center justify-between pt-4 mt-auto">
              <button 
                onClick={handleNextTip}
                className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-white hover:bg-white/35 active:scale-95 transition-all outline-none"
              >
                Next Hack
              </button>
              <span className="text-[10px] opacity-60">
                {tipIndex + 1} of {TEEN_HEALTH_HACKS.length}
              </span>
            </div>

            {/* Background design clip */}
            <div className="absolute top-0 right-0 opacity-10 translate-x-1/4 -translate-y-1/4 pointer-events-none">
              <HeartPulse className="h-44 w-44" />
            </div>
          </div>

        </div>

      </div>

      {/* Personalized Weight-Based Diet & Portion Guide Panel */}
      <section className="bg-white rounded-2xl p-6 shadow-sm shadow-[#006b5f]/5 border border-[#bacac5]/20 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-lg md:text-xl font-extrabold text-[#0b1c30]">
              Weight-Adapted Portion & Diet Plan
            </h3>
            <p className="text-xs text-[#006b5f] font-semibold mt-0.5">
              Live nutritional structure calculated for your <span className="underline font-bold">{weight} kg</span> body weight
            </p>
          </div>
          <div className="bg-[#2dd4bf]/10 border border-[#2dd4bf]/30 rounded-xl px-3.5 py-1.5 text-center flex-shrink-0 self-start sm:self-center">
            <span className="block text-[8px] uppercase tracking-wider font-extrabold text-[#00574d]">Portion Scale Factor</span>
            <span className="block font-mono text-xs sm:text-sm font-extrabold text-[#006b5f]">
              {Math.round((weight / 64.5) * 100)}% <span className="text-[10px] font-normal text-[#3c4a46]/70">({(weight / 64.5).toFixed(2)}x baseline)</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Breakfast Box */}
          <div className="bg-[#f8f9ff] p-3.5 rounded-xl border border-[#eff4ff] space-y-1 hover:border-[#62fae3] transition-all">
            <span className="block text-[10px] uppercase tracking-wider font-extrabold text-[#3c4a46]/70">1. Breakfast Target (25%)</span>
            <span className="block font-mono text-sm sm:text-base font-extrabold text-[#0b1c30]">
              {Math.round(GOAL_CALORIES * 0.25)} kcal
            </span>
            <span className="block text-[10px] text-[#3c4a46]/60 leading-tight">
              Ideal for stabilizing active morning energy and focus.
            </span>
          </div>

          {/* Lunch Box */}
          <div className="bg-[#f8f9ff] p-3.5 rounded-xl border border-[#eff4ff] space-y-1 hover:border-[#62fae3] transition-all">
            <span className="block text-[10px] uppercase tracking-wider font-extrabold text-[#3c4a46]/70">2. Lunch Target (35%)</span>
            <span className="block font-mono text-sm sm:text-base font-extrabold text-[#0b1c30]">
              {Math.round(GOAL_CALORIES * 0.35)} kcal
            </span>
            <span className="block text-[10px] text-[#3c4a46]/60 leading-tight">
              High-protein fuel for study sessions & daily workloads.
            </span>
          </div>

          {/* Dinner Box */}
          <div className="bg-[#f8f9ff] p-3.5 rounded-xl border border-[#eff4ff] space-y-1 hover:border-[#62fae3] transition-all">
            <span className="block text-[10px] uppercase tracking-wider font-extrabold text-[#3c4a46]/70">3. Dinner Target (30%)</span>
            <span className="block font-mono text-sm sm:text-base font-extrabold text-[#0b1c30]">
              {Math.round(GOAL_CALORIES * 0.30)} kcal
            </span>
            <span className="block text-[10px] text-[#3c4a46]/60 leading-tight">
              Light evening nutrients to optimize hydration & recovery.
            </span>
          </div>

          {/* Snacks Box */}
          <div className="bg-[#f8f9ff] p-3.5 rounded-xl border border-[#eff4ff] space-y-1 hover:border-[#62fae3] transition-all">
            <span className="block text-[10px] uppercase tracking-wider font-extrabold text-[#3c4a46]/70">4. Snack/Fuel (10%)</span>
            <span className="block font-mono text-sm sm:text-base font-extrabold text-[#0b1c30]">
              {Math.round(GOAL_CALORIES * 0.10)} kcal
            </span>
            <span className="block text-[10px] text-[#3c4a46]/60 leading-tight">
              Antioxidant glow boost or clean fibrous seed bite.
            </span>
          </div>

        </div>

        {/* Dynamic Rules Explainer */}
        <div className="bg-[#2dd4bf]/5 rounded-xl p-4 border border-[#2dd4bf]/15 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <div className="space-y-1">
            <span className="inline-block text-[10px] bg-[#006b5f]/15 text-[#00574d] px-2 py-0.5 rounded font-extrabold uppercase tracking-wider mr-2">
              Body Composition Analysis
            </span>
            <p className="text-xs text-[#0b1c30] font-medium leading-normal">
              Based on the **Metabolism Science Rule** for a **{weight} kg** body frame:
            </p>
            <ul className="text-[11px] text-[#3c4a46] space-y-1 font-medium list-disc list-inside">
              <li>Eat exactly <strong className="text-[#006b5f]">{state.profile.goal === 'build_muscle' ? '2.1g' : state.profile.goal === 'stay_active' ? '1.6g' : '1.8g'}g</strong> of premium protein per kg of body weight daily (Target: <strong className="text-slate-800">{GOAL_PROTEIN}g total</strong>).</li>
              <li>Sustained hydration threshold sits at <strong className="text-[#006b5f]">{Math.round(weight * 35 / 100) / 10} Liters</strong> (~<strong className="text-slate-800">{Math.round(weight * 0.12)} glasses</strong> of pure water daily).</li>
            </ul>
          </div>
          <div className="text-right text-[10px] font-bold text-[#3c4a46]/50 uppercase tracking-widest flex items-center gap-1">
            <span>Updating weight in Profile instantly recalibrates these targets!</span>
          </div>
        </div>
      </section>

      {/* Today's Meal Plan horizontal scroll */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg md:text-xl font-extrabold text-[#0b1c30]">
            Today's Logged Plan
          </h3>
          <button 
            onClick={() => onNavigateToTab("eat")} 
            className="text-[#006b5f] hover:text-[#00574d] font-bold text-xs uppercase tracking-wider flex items-center gap-1 hover:underline"
          >
            Explore Options <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        {state.mealLogs.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-[#bacac5]/25 bg-white p-8 text-center">
            <p className="text-[#3c4a46]/70 text-sm font-medium">No foods logged for today yet.</p>
            <button 
              onClick={onOpenLogModal}
              className="mt-3 px-5 py-2 bg-[#006b5f] text-white rounded-full font-bold text-xs shadow-md shadow-[#006b5f]/15 hover:shadow-lg transition-all"
            >
              Log First Meal
            </button>
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-2.5 -mx-4 px-4 scrollbar-thin scrollbar-thumb-teal-100 scrollbar-track-transparent">
            {state.mealLogs.map((meal) => (
              <div 
                key={meal.id} 
                className="min-w-[280px] md:min-w-[300px] bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-[#bacac5]/15 transition-all duration-300 relative group flex-shrink-0"
              >
                {/* Card Image */}
                <div className="h-32 w-full relative overflow-hidden">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    src={meal.imageUrl} 
                    alt={meal.name}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-extrabold text-[#006b5f] uppercase tracking-wider shadow-sm">
                    {meal.type}
                  </div>
                  
                  {/* Delete Button */}
                  <button
                    onClick={() => handleDeleteMeal(meal.id)}
                    className="absolute top-3 right-3 bg-red-500/90 text-white p-1.5 rounded-full hover:bg-red-600 active:scale-90 transition-all opacity-0 group-hover:opacity-100 shadow"
                    title="Remove logged food"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Card Details */}
                <div className="p-4 space-y-1">
                  <h5 className="font-extrabold text-[#0b1c30] text-sm md:text-base line-clamp-1 group-hover:text-[#006b5f] transition-colors">
                    {meal.name}
                  </h5>
                  <div className="flex gap-4 items-center">
                    <span className="flex items-center gap-1 text-[11px] font-bold text-[#3c4a46]/70">
                      <Timer className="h-3.5 w-3.5 text-[#006b5f]" /> {meal.prepTime || "5m"}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-bold text-[#3c4a46]/70">
                      <Flame className="h-3.5 w-3.5 text-orange-500 fill-orange-500/20" /> {meal.calories} kcal
                    </span>
                  </div>
                  <div className="pt-2 flex justify-between text-[10px] text-[#3c4a46]/50 font-mono font-semibold">
                    <span>P: {meal.protein}g</span>
                    <span>C: {meal.carbs}g</span>
                    <span>F: {meal.fats}g</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Weekend Warrior / Hydration Challenge */}
      <section className="bg-gradient-to-r from-[#006b5f]/10 to-[#fd933d]/5 rounded-2xl p-5 border-2 border-dashed border-[#006b5f]/20 flex flex-col md:flex-row items-center gap-4 justify-between">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-md shadow-[#006b5f]/5 flex-shrink-0 border border-[#2dd4bf]/20">
            <Trophy className="h-7 w-7 text-[#006b5f] animate-pulse" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h4 className="font-extrabold text-base text-[#006b5f]">
                Weekend Warrior Challenge
              </h4>
              {state.challengeJoined && (
                <span className="bg-[#2dd4bf] text-[#00201c] font-bold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-widest">
                  Active
                </span>
              )}
            </div>
            <p className="text-xs text-[#3c4a46] font-medium leading-relaxed">
              Log at least 8 glasses of pure water daily for 3 days straight to build optimal kidney detox stamina.
            </p>
            
            {state.challengeJoined && (
              <div className="flex items-center gap-3 pt-2 text-[#0b1c30]">
                <span className="text-xs font-bold">
                  Today's Intake: <span className="text-[#006b5f] font-extrabold">{state.waterIntake}/8 glasses</span>
                </span>
                
                {/* Increments */}
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => handleAdjustWater(-1)}
                    className="p-1 rounded-full bg-white border border-[#bacac5]/30 hover:bg-gray-100 active:scale-90 transition-all text-[#3c4a46]"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <button 
                    onClick={() => handleAdjustWater(1)}
                    className="p-1 rounded-full bg-[#006b5f] text-white hover:bg-[#00574d] active:scale-90 transition-all"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <button 
          onClick={() => {
            onUpdateState({ challengeJoined: !state.challengeJoined });
          }}
          className={`w-full md:w-auto px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wide shadow transition-all outline-none ${
            state.challengeJoined
              ? "bg-[#ffa2ce] hover:bg-[#ffd8e7] text-black"
              : "bg-gradient-to-r from-[#006b5f] to-[#2dd4bf] text-white hover:shadow-md active:scale-95 shadow-[#006b5f]/15"
          }`}
        >
          {state.challengeJoined ? "Leave Challenge" : "Join Challenge"}
        </button>
      </section>

    </div>
  );
}
