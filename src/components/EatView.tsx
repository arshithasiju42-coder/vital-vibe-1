import React, { useState, useMemo } from "react";
import { Search, Flame, Timer, Bookmark, BookmarkCheck, Sparkles, Check, CheckCircle, X, ChevronRight, ChevronLeft, CheckSquare, Square, Info, Play, Award } from "lucide-react";
import { AppState, MealLog } from "../types";
import { SMART_PICKS } from "../data";

interface EatViewProps {
  state: AppState;
  onUpdateState: (next: Partial<AppState>) => void;
  onAddMeal: (meal: Omit<MealLog, "id">) => void;
}

export default function EatView({ state, onUpdateState, onAddMeal }: EatViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [showToast, setShowToast] = useState<string | null>(null);
  
  // Recipe detail modal state
  const [selectedRecipe, setSelectedRecipe] = useState<MealLog | null>(null);
  const [checkedIngredients, setCheckedIngredients] = useState<string[]>([]);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isCookMode, setIsCookMode] = useState<boolean>(false);
  const [portionMode, setPortionMode] = useState<"standard" | "adapted">("adapted");

  const handleToggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    let updated = [...state.recipeSavedIds];
    if (updated.includes(id)) {
      updated = updated.filter((x) => x !== id);
    } else {
      updated.push(id);
    }
    onUpdateState({ recipeSavedIds: updated });
  };

  const handleTrackMealDirectly = (meal: MealLog, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    onAddMeal({
      name: meal.name,
      type: meal.type,
      calories: meal.calories,
      protein: meal.protein,
      carbs: meal.carbs,
      fats: meal.fats,
      prepTime: meal.prepTime,
      imageUrl: meal.imageUrl,
      description: meal.description
    });

    // Increment streak
    onUpdateState({ streak: Math.min(7, state.streak + 1) });

    setShowToast(`Logged "${meal.name}" into today's calorie balances! Streak updated.`);
    setTimeout(() => setShowToast(null), 3000);
  };

  const openRecipeDetails = (recipe: MealLog) => {
    setSelectedRecipe(recipe);
    setCheckedIngredients([]);
    setActiveStepIndex(0);
    setIsCookMode(false);
    setPortionMode("adapted");
  };

  const toggleIngredientCheck = (ing: string) => {
    if (checkedIngredients.includes(ing)) {
      setCheckedIngredients(checkedIngredients.filter(i => i !== ing));
    } else {
      setCheckedIngredients([...checkedIngredients, ing]);
    }
  };

  const filteredPicks = useMemo(() => {
    return SMART_PICKS.filter((item) => {
      // Metric match
      const nameMatch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()));
      
      if (!nameMatch) return false;

      if (activeFilter === "All") return true;
      if (activeFilter === "Energy" && item.badge === "Energy") return true;
      if (activeFilter === "Focus" && item.badge === "Best for Focus") return true;
      if (activeFilter === "Strength" && item.badge === "Strength") return true;
      if (activeFilter === "Skin" && item.badge === "Best for Skin") return true;
      
      return false;
    });
  }, [searchTerm, activeFilter]);

  return (
    <div className="space-y-6 pb-20">
      
      {/* Toast Warning */}
      {showToast && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-[#006b5f] text-white font-label-md text-xs py-3 px-5 rounded-full shadow-xl flex items-center gap-2 animate-bounce border border-[#62fae3]/30">
          <CheckCircle className="h-4 w-4 text-[#62fae3] flex-shrink-0" />
          <span>{showToast}</span>
        </div>
      )}

      {/* Header Search Block */}
      <section className="space-y-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-[#3c4a46]/50" />
          </div>
          <input 
            type="text" 
            placeholder="Search healthy snacks, skin remedies or breakfast recipes..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#f1f5f9] border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-[#2dd4bf] text-[#0b1c30] placeholder-[#3c4a46]/45 text-sm transition-all shadow-sm outline-none"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2.5 overflow-x-auto hide-scrollbar pb-1">
          {["All", "Skin", "Energy", "Focus", "Strength"].map((pill) => {
            const isActive = activeFilter === pill;
            return (
              <button
                key={pill}
                onClick={() => setActiveFilter(pill)}
                className={`flex items-center gap-1.5 px-5 py-2 rounded-full font-bold text-xs uppercase tracking-wide transition-all outline-none ${
                  isActive
                    ? "bg-[#006b5f] text-white shadow-md shadow-[#006b5f]/15"
                    : "bg-[#eff4ff] text-[#3c4a46] hover:bg-[#d3e4fe]"
                }`}
              >
                {pill}
              </button>
            );
          })}
        </div>
      </section>

      {/* Smart Picks Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-extrabold text-[#0b1c30]">
            Smart Picks & Skin Glow Recipes
          </h2>
          <span className="text-xs text-[#3c4a46]/60 font-semibold uppercase tracking-wider">
            Showing {filteredPicks.length} picks
          </span>
        </div>

        {/* Food grid container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPicks.map((pick) => {
            const isBookmarked = state.recipeSavedIds.includes(pick.id);
            const isLargeFeatured = pick.id === "pick_zen"; // Zen Quinoa Bowl large layout
            
            return (
              <div 
                key={pick.id}
                onClick={() => openRecipeDetails(pick)}
                className={`group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-md border border-[#bacac5]/15 transition-all duration-300 flex flex-col cursor-pointer ${
                  isLargeFeatured ? "md:col-span-2" : ""
                }`}
              >
                {/* Image panel */}
                <div className={`w-full overflow-hidden relative ${
                  isLargeFeatured ? "h-64 sm:h-72" : "h-44"
                }`}>
                  <img 
                    src={pick.imageUrl} 
                    alt={pick.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Badge */}
                  {pick.badge && (
                    <div className="absolute top-3 left-3 bg-[#006b5f] text-[#62fae3] font-extrabold text-[9px] px-3 py-1 rounded-full uppercase tracking-widest shadow">
                      {pick.badge}
                    </div>
                  )}

                  {/* Bookmark badge on cover for large features */}
                  {isLargeFeatured && (
                    <button
                      onClick={(e) => handleToggleBookmark(pick.id, e)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/70 backdrop-blur-md text-[#006b5f] hover:bg-white active:scale-90 transition-all shadow"
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="h-4.5 w-4.5 text-[#006b5f] fill-current" />
                      ) : (
                        <Bookmark className="h-4.5 w-4.5" />
                      )}
                    </button>
                  )}
                </div>

                {/* Info and interaction panel */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between">
                      {pick.benefit ? (
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#944a00]">
                          {pick.benefit}
                        </span>
                      ) : (
                        <span></span>
                      )}
                      {pick.ingredients && (
                        <span className="text-[10px] font-bold text-[#006b5f] bg-[#2dd4bf]/10 px-2 py-0.5 rounded-full">
                          {pick.ingredients.length} Ingredients
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-base md:text-lg text-[#0b1c30] mt-0.5 group-hover:text-[#006b5f] transition-colors">
                      {pick.name}
                    </h3>
                    <p className="text-xs text-[#3c4a46]/85 mt-2 leading-relaxed">
                      {pick.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#eff4ff] flex flex-col sm:flex-row items-center gap-3 justify-between mt-auto">
                    
                    {/* Nutrient overview */}
                    <div className="flex gap-4 items-center">
                      <span className="flex items-center gap-1 text-[11px] font-bold text-[#3c4a46]/70">
                        <Timer className="h-3.5 w-3.5 text-[#006b5f]" /> {pick.prepTime}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] font-bold text-[#3c4a46]/70">
                        <Flame className="h-3.5 w-3.5 text-orange-500 fill-orange-500/20" /> {pick.calories} kcal
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 w-full sm:w-auto" onClick={(e) => e.stopPropagation()}>
                      
                      {!isLargeFeatured && (
                        <button
                          onClick={(e) => handleToggleBookmark(pick.id, e)}
                          className="p-2.5 rounded-xl bg-[#eff4ff] text-[#006b5f] hover:bg-[#d3e4fe] active:scale-90 transition-all border border-[#eff4ff]"
                          title="Save recipe"
                        >
                          {isBookmarked ? (
                            <BookmarkCheck className="h-4.5 w-4.5 text-[#006b5f] fill-current" />
                          ) : (
                            <Bookmark className="h-4.5 w-4.5" />
                          )}
                        </button>
                      )}

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openRecipeDetails(pick);
                        }}
                        className="px-4 py-2.5 rounded-xl border border-[#006b5f]/30 text-[#006b5f] hover:bg-[#006b5f]/5 font-bold text-[10px] uppercase tracking-wide transition-all"
                      >
                        View Recipe
                      </button>

                      <button
                        onClick={(e) => handleTrackMealDirectly(pick, e)}
                        className="flex-1 sm:flex-none uppercase tracking-wider font-extrabold text-[10px] px-5 py-2.5 rounded-xl bg-[#006b5f] text-white hover:bg-[#00574d] active:scale-95 transition-all text-center"
                      >
                        Track Meal
                      </button>

                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* Smart Recipe Detail Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 bg-[#0b1c30]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col shadow-2xl relative animate-scale-up">
            
            {/* Modal sticky top banner with image & close button */}
            <div className="h-56 sm:h-64 relative flex-shrink-0">
              <img 
                src={selectedRecipe.imageUrl} 
                alt={selectedRecipe.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              
              <button 
                onClick={() => setSelectedRecipe(null)}
                className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/80 transition-all outline-none"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 text-white">
                <div className="flex items-center gap-2">
                  {selectedRecipe.badge && (
                    <span className="bg-[#2dd4bf] text-[#00574d] text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {selectedRecipe.badge}
                    </span>
                  )}
                  {selectedRecipe.benefit && (
                    <span className="bg-[#944a00] text-amber-100 text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {selectedRecipe.benefit}
                    </span>
                  )}
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold mt-1 tracking-tight">
                  {selectedRecipe.name}
                </h3>
                <p className="text-white/80 text-xs mt-1 max-w-lg line-clamp-2">
                  {selectedRecipe.description}
                </p>
              </div>
            </div>

            {/* Scrollable contents segment */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1">
              
              {/* Portion Selector Tabs */}
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-[#eff4ff]/30 p-3.5 rounded-2xl border border-[#eff4ff]">
                <div className="text-left w-full sm:w-auto">
                  <span className="block text-xs font-extrabold text-[#0b1c30]">Weight-Adapted Sizing</span>
                  <span className="block text-[10px] text-[#3c4a46]/70 leading-tight">Tailored to your entered weight: <strong className="text-[#006b5f] font-bold">{state.profile.weight} kg</strong></span>
                </div>
                <div className="flex bg-[#cbd5e1]/40 p-1 rounded-xl w-full sm:w-auto justify-between sm:justify-start">
                  <button
                    onClick={() => setPortionMode("standard")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      portionMode === "standard"
                        ? "bg-white text-[#0b1c30] shadow-sm"
                        : "text-[#3c4a46]/70 hover:text-[#0b1c30]"
                    }`}
                  >
                    Standard (100%)
                  </button>
                  <button
                    onClick={() => setPortionMode("adapted")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all relative ${
                      portionMode === "adapted"
                        ? "bg-[#006b5f] text-white shadow-sm"
                        : "text-[#3c4a46]/70 hover:text-[006b5f]"
                    }`}
                  >
                    My Target ({Math.round((state.profile.weight / 64.5) * 100)}%)
                    <span className="absolute -top-1 -right-1 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                    </span>
                  </button>
                </div>
              </div>

              {/* Nutrients Macro Pill Row */}
              <div className="bg-[#eff4ff]/60 p-4 rounded-2xl border border-[#e5eeff] grid grid-cols-4 gap-2 text-center">
                <div className="space-y-0.5">
                  <span className="block text-[10px] uppercase tracking-wider font-extrabold text-[#3c4a46]/70">Energy</span>
                  <span className="block font-mono text-xs sm:text-sm font-extrabold text-[#0b1c30]">
                    {Math.round(selectedRecipe.calories * (portionMode === "adapted" ? (state.profile.weight / 64.5) : 1.0))} kcal
                  </span>
                </div>
                <div className="space-y-0.5 border-l border-[#e5eeff]">
                  <span className="block text-[10px] uppercase tracking-wider font-extrabold text-[#3c4a46]/70">Protein</span>
                  <span className="block font-mono text-xs sm:text-sm font-extrabold text-[#006b5f]">
                    {Math.round(selectedRecipe.protein * (portionMode === "adapted" ? (state.profile.weight / 64.5) : 1.0))}g
                  </span>
                </div>
                <div className="space-y-0.5 border-l border-[#e5eeff]">
                  <span className="block text-[10px] uppercase tracking-wider font-extrabold text-[#3c4a46]/70">Carbs</span>
                  <span className="block font-mono text-xs sm:text-sm font-extrabold text-orange-600">
                    {Math.round(selectedRecipe.carbs * (portionMode === "adapted" ? (state.profile.weight / 64.5) : 1.0))}g
                  </span>
                </div>
                <div className="space-y-0.5 border-l border-[#e5eeff]">
                  <span className="block text-[10px] uppercase tracking-wider font-extrabold text-[#3c4a46]/70">Healthy Fats</span>
                  <span className="block font-mono text-xs sm:text-sm font-extrabold text-rose-600">
                    {Math.round(selectedRecipe.fats * (portionMode === "adapted" ? (state.profile.weight / 64.5) : 1.0))}g
                  </span>
                </div>
              </div>

              {/* Cook Mode Trigger Bar */}
              <div className="flex items-center justify-between p-3.5 bg-gradient-to-r from-[#2dd4bf]/10 to-[#006b5f]/10 rounded-xl border border-[#2dd4bf]/20">
                <div className="flex items-center gap-2.5">
                  <Play className="h-5 w-5 text-[#006b5f] fill-current animate-pulse" />
                  <div>
                    <span className="block font-extrabold text-xs text-[#0b1c30]">Launch Interactive Cook Mode!</span>
                    <span className="block text-[10px] text-[#3c4a46]">Let's prepare this step-by-step together.</span>
                  </div>
                </div>
                <button 
                  onClick={() => setIsCookMode(!isCookMode)}
                  className="bg-[#006b5f] hover:bg-[#00574d] text-white font-extrabold text-xs px-4 py-1.5 rounded-lg transition-transform active:scale-95"
                >
                  {isCookMode ? "Show Full List" : "Start Cooking 🍳"}
                </button>
              </div>

              {/* Ingredients & Steps Dynamic Panels */}
              {!isCookMode ? (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Ingredients Left Panel (5 columns) */}
                  <div className="md:col-span-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-extrabold text-sm text-[#0b1c30] uppercase tracking-wider">
                        Ingredients Needed
                      </h4>
                      <span className="text-[10px] text-[#3c4a46]/60 font-semibold">
                        {checkedIngredients.length}/{selectedRecipe.ingredients?.length || 0} Ready
                      </span>
                    </div>

                    <div className="space-y-2">
                      {selectedRecipe.ingredients ? (
                        selectedRecipe.ingredients.map((ing, i) => {
                          const isChecked = checkedIngredients.includes(ing);
                          return (
                            <div 
                              key={i}
                              onClick={() => toggleIngredientCheck(ing)}
                              className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer select-none transition-all ${
                                isChecked 
                                  ? "bg-[#2dd4bf]/5 border-[#2dd4bf]/50 text-[#3c4a46]/70 line-through" 
                                  : "bg-[#f8f9ff] border-[#eff4ff] text-[#0b1c30] hover:bg-white hover:border-[#2dd4bf]/30"
                              }`}
                            >
                              <div className="mt-0.5">
                                {isChecked ? (
                                  <CheckSquare className="h-4 w-4 text-[#006b5f] flex-shrink-0" />
                                ) : (
                                  <Square className="h-4 w-4 text-[#3c4a46]/45 flex-shrink-0" />
                                )}
                              </div>
                              <span className="text-[11px] font-bold leading-normal">{ing}</span>
                            </div>
                          );
                        })
                      ) : (
                        <p className="text-xs text-[#3c4a46]/60">Standard assembly using fresh fruits and proteins.</p>
                      )}
                    </div>
                  </div>

                  {/* Directions Right Panel (7 columns) */}
                  <div className="md:col-span-7 space-y-3">
                    <h4 className="font-extrabold text-sm text-[#0b1c30] uppercase tracking-wider">
                      How to Make It
                    </h4>

                    <div className="space-y-4">
                      {selectedRecipe.instructions ? (
                        selectedRecipe.instructions.map((step, i) => (
                          <div key={i} className="flex gap-3 items-start group">
                            <div className="w-6 h-6 rounded-full bg-[#006b5f]/10 text-[#006b5f] flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 group-hover:bg-[#006b5f] group-hover:text-white transition-colors">
                              {i + 1}
                            </div>
                            <p className="text-xs text-[#3c4a46] font-medium leading-relaxed pt-0.5">
                              {step}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-center text-[#3c4a46]/50">Clean ingredients and combine them carefully.</p>
                      )}
                    </div>
                  </div>

                </div>
              ) : (
                /* Cook Mode Active View (Slide Deck style) */
                <div className="bg-[#f1f5f9]/60 p-6 rounded-2xl border border-[#eff4ff] space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 bg-[#006b5f]/10 px-2.5 py-1 rounded-full">
                      <Sparkles className="h-3.5 w-3.5 text-[#006b5f]" />
                      <span className="text-[10px] font-extrabold text-[#006b5f] uppercase tracking-wider">
                        Step-by-Step Cook Mode
                      </span>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#3c4a46]">
                      {activeStepIndex + 1} of {selectedRecipe.instructions?.length || 1}
                    </span>
                  </div>

                  {/* Step Progress Bar & Card */}
                  <div className="h-2 w-full bg-[#eff4ff] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#2dd4bf] to-[#006b5f]"
                      style={{ width: `${((activeStepIndex + 1) / (selectedRecipe.instructions?.length || 1)) * 100}%` }}
                    />
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-[#eff4ff] min-h-[100px] flex items-center justify-center text-center">
                    <p className="text-sm font-semibold text-[#0b1c30] leading-relaxed">
                      {selectedRecipe.instructions ? selectedRecipe.instructions[activeStepIndex] : "Combine ingredients carefully."}
                    </p>
                  </div>

                  {/* Navigation step buttons */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      disabled={activeStepIndex === 0}
                      onClick={() => setActiveStepIndex(prev => prev - 1)}
                      className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#006b5f] bg-white rounded-lg border border-[#006b5f]/20 hover:bg-[#eff4ff] disabled:opacity-30 disabled:pointer-events-none transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Prev Step
                    </button>

                    {activeStepIndex < (selectedRecipe.instructions?.length || 1) - 1 ? (
                      <button
                        onClick={() => setActiveStepIndex(prev => prev + 1)}
                        className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#006b5f] rounded-lg hover:bg-[#00574d] transition-colors"
                      >
                        Next Step
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <div className="flex items-center gap-1 bg-[#62fae3]/20 px-3 py-1.5 rounded-lg border border-teal-300">
                        <Award className="h-4 w-4 text-[#006b5f]" />
                        <span className="text-[10px] font-extrabold text-[#00574d] uppercase tracking-wider">Ready to Track!</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>

            {/* Modal sticky bottom action drawer */}
            <div className="p-5 border-t border-[#eff4ff] bg-[#f8f9ff]/60 flex items-center justify-between gap-3 flex-shrink-0">
              <button
                onClick={(e) => handleToggleBookmark(selectedRecipe.id, e)}
                className="p-3.5 rounded-xl border border-[#bacac5]/20 bg-white text-[#006b5f] hover:bg-[#eff4ff] active:scale-95 transition-all flex items-center gap-2 font-bold text-xs"
              >
                {state.recipeSavedIds.includes(selectedRecipe.id) ? (
                  <>
                    <BookmarkCheck className="h-4 w-4 text-[#006b5f] fill-current" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" />
                    <span>Save to Bookmarks</span>
                  </>
                )}
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedRecipe(null)}
                  className="px-4 py-3 rounded-xl hover:bg-[#e5eeff] text-[#3c4a46] font-bold text-xs"
                >
                  Close
                </button>
                <button
                  onClick={(e) => {
                    const trackingFactor = portionMode === "adapted" ? (state.profile.weight / 64.5) : 1.0;
                    const customizedMeal = {
                      ...selectedRecipe,
                      name: portionMode === "adapted" ? `${selectedRecipe.name} (Adapted)` : selectedRecipe.name,
                      calories: Math.round(selectedRecipe.calories * trackingFactor),
                      protein: Math.round(selectedRecipe.protein * trackingFactor),
                      carbs: Math.round(selectedRecipe.carbs * trackingFactor),
                      fats: Math.round(selectedRecipe.fats * trackingFactor),
                    };
                    handleTrackMealDirectly(customizedMeal, e);
                    setSelectedRecipe(null);
                  }}
                  className="px-6 py-3 rounded-xl bg-[#006b5f] hover:bg-[#00574d] text-white font-extrabold text-xs uppercase tracking-wider shadow"
                >
                  Log This Meal
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Progress Mini-Section */}
      <section className="pt-4">
        <div className="bg-gradient-to-br from-[#ffffff] to-[#eff4ff] p-5 rounded-2xl border border-[#bacac5]/20 relative overflow-hidden shadow-sm">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-[#2dd4bf]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 space-y-3">
            <h4 className="font-extrabold text-xs text-[#006b5f] uppercase tracking-widest">
              Weekly Goal Progress
            </h4>
            
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-base text-[#0b1c30]">
                Healthy Eating Streak
              </span>
              <span className="font-extrabold text-base text-[#006b5f]">
                {state.streak}/7 Days
              </span>
            </div>

            {/* Streak bar */}
            <div className="h-3 w-full bg-[#d3e4fe]/50 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#2dd4bf] to-[#006b5f] rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(45,212,191,0.5)]"
                style={{ width: `${(state.streak / 7) * 100}%` }}
              />
            </div>

            <p className="text-xs text-[#3c4a46] font-medium leading-relaxed">
              {state.streak >= 7 ? (
                "🏆 Incredible job! You hit the maximum 7-day healthy eating streak!"
              ) : (
                `You're doing great! Log ${7 - state.streak} more healthy picks this week to hit your full stamina target.`
              )}
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
