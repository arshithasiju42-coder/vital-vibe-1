import React, { useState } from "react";
import { X, Plus, Sparkles, AlertCircle } from "lucide-react";
import { MealLog } from "../types";

interface TrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddMeal: (meal: Omit<MealLog, "id">) => void;
}

const QUICK_SNACKS = [
  { name: "Sip-To-Glow Berry Booster", calories: 95, protein: 8, carbs: 14, fats: 1, type: "Snack" as const, prepTime: "2m", imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUflVDDgE0bDZV3JLIhwHUMkEwP9AS9JTlFYhA1fN6RgHX4XslNMgbfDioJ1ILHBF7iekRC5ZWkPW0ShxElrnuG2owFcpE3T5KTiiWzJ4pU6HAPkcEC_hS53fs4IpwIVIqgNqAsB32D1woBusc1pr1fjoOWIMHDkhXMxKGoO0x7taXu4ghWGcQRBQqt-F-uVtCslVg4Y-hZLcjsLxLf_OwgQEEmRxyX1ghA8NyLp-9DikxTPRbyNChqOERJaWXJcrrT3wvSyBG7hE" },
  { name: "Crisp Apple & Almond Butter", calories: 180, protein: 4, carbs: 22, fats: 10, type: "Snack" as const, prepTime: "2m", imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDq_50Teuu1Q9l7rFn3ZcmJxNCGNV89fTsnOv8rQt9-IjLExWXzjTiHS-514nFoj6os_gLtlZsvRlza-qyeZOt9huuUik1RcBQeG4C-1aFLsKavBjwBfK689YsqIcd7EF5KE_DAIH7UdPITEdBlmYkMNeriRNaE_eRcg7Y3yzKbKsVnu6l4PNULP2MIK_fNIdB1MRc5i2ioyTS0q-lKllaraVDsiqvIu_CKpmdwIA3NuDMQfjTzviLn6KtmywSHWmAqv5uS3xb4QTk" },
  { name: "Creamy Greek Yogurt & Berries", calories: 150, protein: 12, carbs: 15, fats: 3, type: "Snack" as const, prepTime: "3m", imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUflVDDgE0bDZV3JLIhwHUMkEwP9AS9JTlFYhA1fN6RgHX4XslNMgbfDioJ1ILHBF7iekRC5ZWkPW0ShxElrnuG2owFcpE3T5KTiiWzJ4pU6HAPkcEC_hS53fs4IpwIVIqgNqAsB32D1woBusc1pr1fjoOWIMHDkhXMxKGoO0x7taXu4ghWGcQRBQqt-F-uVtCslVg4Y-hZLcjsLxLf_OwgQEEmRxyX1ghA8NyLp-9DikxTPRbyNChqOERJaWXJcrrT3wvSyBG7hE" },
  { name: "Warm Matcha Protein Shake", calories: 210, protein: 22, carbs: 11, fats: 4, type: "Snack" as const, prepTime: "1m", imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMRqspXnIo5846l00IQ5_sRsg9Dk70WNKBOlCue5Gjc9d7IVGekhSS1lhkk7k6KjMosXCE6z2Jxwa554-3VKzuS80VAww3GFN51IgMqKCqguSE9rpKTH3EbiqplsJl1Oql5A2TS7_rQSPZmwuWPyCMdIGR8JHrEs20r60axfE0RhzY0z7TZTQL8cThDrcISHBvyXnJ5zntk4HdKeM43DKPmv0vveqQb3dyoaRdCgNvVHBmkxm_MwfXuPJqlBFtS2bu4M5rKKn2Dao" },
  { name: "Active Seed & Nut Trailmix", calories: 160, protein: 6, carbs: 13, fats: 11, type: "Snack" as const, prepTime: "1m", imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaOdm4SSQXxJxcXM0FSqC_dw1j-7HlyanXcQ-MjcDLvzj6vKpTiNHAzRV7ReI9K_gmUuvPea5eAu0sY3e0yXP9fRfJn1XxMclCoFH4r5V6hKw2KLWJQ_bTugb8OBW69XlaFV_QrIkWVp17TQpjHvreLrRwwNbiXSESBCyXNp4QJjwCwhC5pQ-I7wU1E55MqUFvL5N5HJ7GX0tap5kT8KYrmvZ7wEkGiZ49WNVDooPwvyUUQbjtZyZJYlGITwXbMSPrexA73_jj9qg" }
];

const MEAL_TYPES = ["Breakfast", "Lunch", "Dinner", "Snack"] as const;

export default function TrackingModal({ isOpen, onClose, onAddMeal }: TrackingModalProps) {
  const [tab, setTab] = useState<"quick" | "custom">("quick");
  const [name, setName] = useState("");
  const [type, setType] = useState<"Breakfast" | "Lunch" | "Dinner" | "Snack">("Breakfast");
  const [calories, setCalories] = useState<number | "">("");
  const [protein, setProtein] = useState<number | "">("");
  const [carbs, setCarbs] = useState<number | "">("");
  const [fats, setFats] = useState<number | "">("");
  const [customError, setCustomError] = useState("");

  const handleCustomInit = () => {
    setType("Breakfast");
  };

  if (!isOpen) return null;

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setCustomError("Please enter a valid meal name.");
      return;
    }
    const calVal = calories === "" ? 150 : Number(calories);
    const pVal = protein === "" ? 10 : Number(protein);
    const cVal = carbs === "" ? 20 : Number(carbs);
    const fVal = fats === "" ? 5 : Number(fats);

    if (calVal < 0 || pVal < 0 || cVal < 0 || fVal < 0) {
      setCustomError("Values cannot be negative.");
      return;
    }

    onAddMeal({
      name,
      type,
      calories: calVal,
      protein: pVal,
      carbs: cVal,
      fats: fVal,
      prepTime: "Custom",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaOdm4SSQXxJxcXM0FSqC_dw1j-7HlyanXcQ-MjcDLvzj6vKpTiNHAzRV7ReI9K_gmUuvPea5eAu0sY3e0yXP9fRfJn1XxMclCoFH4r5V6hKw2KLWJQ_bTugb8OBW69XlaFV_QrIkWVp17TQpjHvreLrRwwNbiXSESBCyXNp4QJjwCwhC5pQ-I7wU1E55MqUFvL5N5HJ7GX0tap5kT8KYrmvZ7wEkGiZ49WNVDooPwvyUUQbjtZyZJYlGITwXbMSPrexA73_jj9qg", // generic beautiful default
      description: "Custom logged meal to match your daily routine."
    });

    // Reset
    setName("");
    setCalories("");
    setProtein("");
    setCarbs("");
    setFats("");
    setCustomError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#0b1c30]/40 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl transition-all border border-[#eff4ff] z-10">
        {/* Header */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#006b5f] to-[#2dd4bf] px-6 py-4 text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#62fae3] animate-pulse" />
            <h3 className="font-headline-md text-lg font-bold">Log Food & Fuel</h3>
          </div>
          <button 
            onClick={onClose}
            className="rounded-full bg-white/10 p-1 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs switcher */}
        <div className="flex border-b border-[#e5eeff] bg-[#f8f9ff]">
          <button
            onClick={() => setTab("quick")}
            className={`flex-1 py-3 text-center font-label-md text-sm transition-all border-b-2 ${
              tab === "quick" 
                ? "border-[#006b5f] text-[#006b5f] font-bold" 
                : "border-transparent text-[#3c4a46]/70 hover:text-[#006b5f]"
            }`}
          >
            Quick Add Snacks
          </button>
          <button
            onClick={() => { setTab("custom"); handleCustomInit(); }}
            className={`flex-1 py-3 text-center font-label-md text-sm transition-all border-b-2 ${
              tab === "custom" 
                ? "border-[#006b5f] text-[#006b5f] font-bold" 
                : "border-transparent text-[#3c4a46]/70 hover:text-[#006b5f]"
            }`}
          >
            Custom Meal Entry
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {tab === "quick" ? (
            <div className="space-y-4">
              <p className="text-xs text-[#3c4a46]/80 font-medium">
                Tap on any nutritious quick-pick below to immediately add it to today's active meal balance logs:
              </p>
              
              <div className="grid grid-cols-1 gap-3">
                {QUICK_SNACKS.map((snack, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onAddMeal(snack);
                      onClose();
                    }}
                    className="flex items-center gap-4 rounded-xl border border-[#bacac5]/20 bg-white p-3 text-left shadow-sm hover:border-[#2dd4bf] hover:shadow-md hover:scale-[1.01] transition-all group"
                  >
                    <img 
                      src={snack.imageUrl} 
                      alt={snack.name} 
                      className="h-14 w-14 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-label-md text-sm text-[#0b1c30] group-hover:text-[#006b5f] line-clamp-1">
                        {snack.name}
                      </h4>
                      <p className="font-mono text-xs text-[#3c4a46]/70 mt-0.5">
                        {snack.calories} kcal • P: {snack.protein}g • C: {snack.carbs}g • F:{snack.fats}g
                      </p>
                    </div>
                    <div className="rounded-full bg-[#f8f9ff] p-2 text-[#006b5f] group-hover:bg-[#2dd4bf]/20 transition-colors">
                      <Plus className="h-4 w-4" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <form onSubmit={handleCustomSubmit} className="space-y-4">
              {customError && (
                <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-xs text-[#ba1a1a] border border-red-100">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <span>{customError}</span>
                </div>
              )}

              <div className="space-y-1">
                <label className="font-label-md text-xs text-[#0b1c30]">Meal Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Scrambled Egg & Spinach Toast"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setCustomError("");
                  }}
                  className="w-full rounded-xl bg-[#eff4ff] border-0 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#2dd4bf] transition-all text-[#0b1c30]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-label-md text-xs text-[#0b1c30]">Category</label>
                  <select
                    value={type}
                    onChange={(e: any) => setType(e.target.value)}
                    className="w-full rounded-xl bg-[#eff4ff] border-0 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#2dd4bf] transition-all text-[#0b1c30]"
                  >
                    {MEAL_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-label-md text-xs text-[#0b1c30]">Calories (kcal)</label>
                  <input
                    type="number"
                    placeholder="e.g. 350"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value === "" ? "" : Number(e.target.value))}
                    className="w-full rounded-xl bg-[#eff4ff] border-0 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#2dd4bf] transition-all text-[#0b1c30]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="space-y-1">
                  <label className="font-label-md text-xs text-[#3c4a46]/90">Protein (g)</label>
                  <input
                    type="number"
                    placeholder="12"
                    value={protein}
                    onChange={(e) => setProtein(e.target.value === "" ? "" : Number(e.target.value))}
                    className="w-full rounded-xl bg-[#eff4ff] border-0 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#2dd4bf] transition-all text-[#0b1c30]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-md text-xs text-[#3c4a46]/90">Carbs (g)</label>
                  <input
                    type="number"
                    placeholder="30"
                    value={carbs}
                    onChange={(e) => setCarbs(e.target.value === "" ? "" : Number(e.target.value))}
                    className="w-full rounded-xl bg-[#eff4ff] border-0 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#2dd4bf] transition-all text-[#0b1c30]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label-md text-xs text-[#3c4a46]/90">Fats (g)</label>
                  <input
                    type="number"
                    placeholder="8"
                    value={fats}
                    onChange={(e) => setFats(e.target.value === "" ? "" : Number(e.target.value))}
                    className="w-full rounded-xl bg-[#eff4ff] border-0 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#2dd4bf] transition-all text-[#0b1c30]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-6 rounded-full bg-gradient-to-r from-[#006b5f] to-[#2dd4bf] py-3 text-center font-label-md text-sm text-white shadow-lg shadow-[#006b5f]/15 hover:shadow-xl hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
              >
                <Plus className="h-4 w-4" />
                Add Meal to Balance
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
