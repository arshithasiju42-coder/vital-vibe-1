import { MealLog, Milestone, WeightEntry, AppState } from "./types";

export const AVATARS = [
  {
    id: "alex_male",
    name: "Alex (Athlete)",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVtycKTFZtqzblqUX7iBUmTyxgo0YHSduXfScAVlUd--Y_Qj5HgCvC_mUo2d5PZbAzuQpYUhQydkVLtk8VseQsza3PO9-iqmhKPlvwI4g1wbtYfMqtlPwP5B5f-bCL7APAxnfFEWoISjVb4B2aPGIy9GpGx7EYInp8g0Ukpz0QX71htZe2TXvfCsEl8aCQLysxmXTopLBaMtdYEw68xr9-AC9dkSliR1APvRCJmlaWHsGNc-T1LxlbDmRrRSog60nT0L4JzL1L-AE"
  },
  {
    id: "alex_female",
    name: "Alex (Fitness)",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDqhiknhQgSaYl7JTmoLiX7FLjXBlEK_fTPJshdfml2hUE38yITZuPGhAqX8GKiFzGMZZmwzrieGw8-pt8BMpxnSQOK-p9epPDwUKtLbCQtfKmT3zJ-Drsd2hwXQenBQhAldjxlAE8PTX2kryF0SIz4bCxadHtbkiojqhw2KLNP3BHC1DWbUr4gZgrr5AYtN_t52uMTJgrpiolJoGgS1jGjSWvRVkwkXebIb4e1SXYAt-FADTTeU-kyharvPYAdyAdrhJaalucQw4"
  },
  {
    id: "alex_casual",
    name: "Alex (Casual)",
    url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGncz6lRw-nWowYbCZaM5ZCJupQhsTwV54ZVZ6SP083SnSB0BeLERGwqA7iaQ-5axXzaFRak1oqiWb18T1HQR3Wo_yahYryFrEj7u4TV1witEZKB4qfsFWZsnJYSUmVCSuVhnCMxY2CJOUMftlppKfqJN-kxVOuP4QkFLEVPg5nhF4ZAjRGCyr8oPw_WZjYq5Xg7APR2dzrvQksyv_5NUdVgpdLHjyyqyzIUjgOOtfcVvp3P-nhOj6B7nPn2nN5iVzgcdf_NG68tk"
  }
];

export const INITIAL_MEAL_PLAN: MealLog[] = [
  {
    id: "m_breakfast",
    name: "Berry Power Yogurt Bowl",
    type: "Breakfast",
    calories: 320,
    protein: 15, //g
    carbs: 45, //g
    fats: 8, //g
    prepTime: "5m",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUflVDDgE0bDZV3JLIhwHUMkEwP9AS9JTlFYhA1fN6RgHX4XslNMgbfDioJ1ILHBF7iekRC5ZWkPW0ShxElrnuG2owFcpE3T5KTiiWzJ4pU6HAPkcEC_hS53fs4IpwIVIqgNqAsB32D1woBusc1pr1fjoOWIMHDkhXMxKGoO0x7taXu4ghWGcQRBQqt-F-uVtCslVg4Y-hZLcjsLxLf_OwgQEEmRxyX1ghA8NyLp-9DikxTPRbyNChqOERJaWXJcrrT3wvSyBG7hE",
    description: "Healthy breakfast bowl with greek yogurt, fresh berries, granola, and a drizzle of honey.",
    ingredients: [
      "1 cup plain Greek Yogurt (non-fat or 2%)",
      "1/2 cup fresh organic blueberries and raspberries",
      "1/4 cup healthy whole-grain honey granola",
      "1 tsp organic raw honey",
      "1/2 tbsp chia seeds"
    ],
    instructions: [
      "Scoop the Greek Yogurt into a clean serving bowl.",
      "Thoroughly wash and pat-dry the fresh berries, then arrange them nicely over the center.",
      "Sprinkle the whole-grain honey granola and chia seeds evenly.",
      "Drizzle raw honey on top for a touch of natural sweetness, and enjoy immediately!"
    ]
  },
  {
    id: "m_lunch",
    name: "Avocado Chicken Quinoa",
    type: "Lunch",
    calories: 480,
    protein: 25,
    carbs: 55,
    fats: 12,
    prepTime: "15m",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_uh4O_uvbPMBsVzMqwqjopRAu2KGajsXg-XNAvZO7qrrdWuyoEQRzcBJnDC6JbYLGTbiW2PJ5M8wJ6i4XzZJLsmIrUfg5PQuh9J0294gFfD_ZM1PZDr_4pp3pEdTti1UixUrCqg6bBAqBIYWbkc590TsznLNRxaGUQW-dQJfq-_kWIeZ2mXpET6XwvDQt5tJefGvbth6JNFUzttTAVNcGOACn8sPx-t0732HUPgwK5oZ4rCubD1TE5CFKXfftSJ5KowQKLJn9wsM",
    description: "A vibrant salad bowl featuring grilled chicken, rich avocado slices, quinoa, and vegetables.",
    ingredients: [
      "1/2 cup organic tri-color quinoa",
      "100g premium skinless chicken breast, grilled",
      "1/2 medium ripe Haas avocado, sliced",
      "1/2 cup English cucumber & cherry tomatoes",
      "1 tbsp extra virgin olive oil & fresh lemon squeeze"
    ],
    instructions: [
      "Rinse and boil quinoa in 1 cup of water for 12 minutes until fluffy. Let it cool slightly.",
      "Chop grilled chicken breast into bite-sized cubes.",
      "In a bowl, arrange the quinoa base, grilled chicken, and fresh cherry tomato quarters.",
      "Peel, slice, and place the fresh avocado on top.",
      "Drizzle with lemon juice and olive oil, and gently toss before serving."
    ]
  },
  {
    id: "m_dinner",
    name: "Zesty Salmon & Veggies",
    type: "Dinner",
    calories: 550,
    protein: 35,
    carbs: 40,
    fats: 18,
    prepTime: "20m",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6vjJRwguthApS6bm0QDDd3iS9Wrc-d4HT8njl1FUXvMIWehQU4aN4LcHqSYxdPYEdIN4HLLcXNbBWIZU0yTblBDVgoDEdsNzWh6UAevkJ1XKyRpPG3UXTVLICsN64YPeoVwiyHqGTNvDg7e3cNM6Fm8A3wh3jQlvgMc7qYMqRiyYZP0MGpgS0eIq272KTnGahh3bthlIUz_oMDiT3hthTRgLNLxSZk0BJ5h24i5TUNxVQGZmQzC8q3WHBxshOPjoEpS_n_GF95U0",
    description: "Sustainably grilled salmon fillet with steamed asparagus and roasted sweet potato wedges.",
    ingredients: [
      "120g fresh Atlantic salmon fillet",
      "1 medium sweet potato, cut into thin wedges",
      "6-8 thick green asparagus spears, trimmed",
      "1 tbsp olive oil",
      "1 slice fresh lemon & pinch of rosemary, sea salt, pepper"
    ],
    instructions: [
      "Preheat your oven or air-fryer to 400°F (200°C).",
      "Toss sweet potato wedges in olive oil and rosemary, then place on a sheet to bake for 15 minutes.",
      "Season the salmon fillet with lemon juice, sea salt, pepper, and place next to the potatoes.",
      "Add asparagus to the tray during the final 8 minutes of baking.",
      "Plate carefully and squeeze warm lemon on salmon before eating."
    ]
  }
];

export const SMART_PICKS: MealLog[] = [
  {
    id: "pick_skin_avocado",
    name: "Glowing Avocado Citrus Salad",
    type: "Lunch",
    calories: 360,
    protein: 10,
    carbs: 24,
    fats: 28,
    prepTime: "8m",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaOdm4SSQXxJxcXM0FSqC_dw1j-7HlyanXcQ-MjcDLvzj6vKpTiNHAzRV7ReI9K_gmUuvPea5eAu0sY3e0yXP9fRfJn1XxMclCoFH4r5V6hKw2KLWJQ_bTugb8OBW69XlaFV_QrIkWVp17TQpjHvreLrRwwNbiXSESBCyXNp4QJjwCwhC5pQ-I7wU1E55MqUFvL5N5HJ7GX0tap5kT8KYrmvZ7wEkGiZ49WNVDooPwvyUUQbjtZyZJYlGITwXbMSPrexA73_jj9qg",
    badge: "Best for Skin",
    benefit: "Collagen & Radiance",
    description: "Rich in high-potency Vitamin E monounsaturated fats from premium ripe avocados, combined with pure zinc-laden seeds and vitamin C to naturally shield skin layers and boost elastic glow.",
    ingredients: [
      "1 full medium ripe Haas avocado, diced",
      "1/2 fresh ruby red grapefruit or orange, sliced into wedges",
      "2 cups organic baby spinach & Swiss chard",
      "1 tbsp raw pumpkin seeds (zinc powerhouse)",
      "1 tbsp cold-pressed olive oil & lime citrus glaze"
    ],
    instructions: [
      "Wash and spin-dry your leafy baby greens, placing them as a base inside a wide salad bowl.",
      "Gently slice the avocado and distribute the creamy pieces over the greens.",
      "Segment the citrus citrus fruit, discarding any bitter white rinds, and drop them over the bowl.",
      "Dry-toast the raw pumpkin seeds in a hot skillet for 1 minute till fragrant, then scatter on top.",
      "Drizzle with the cold-pressed olive oil and lime citrus glaze, tossing with a light touch."
    ]
  },
  {
    id: "pick_skin_parfait",
    name: "Wild Berry Glow Parfait",
    type: "Snack",
    calories: 220,
    protein: 15,
    carbs: 32,
    fats: 6,
    prepTime: "5m",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUflVDDgE0bDZV3JLIhwHUMkEwP9AS9JTlFYhA1fN6RgHX4XslNMgbfDioJ1ILHBF7iekRC5ZWkPW0ShxElrnuG2owFcpE3T5KTiiWzJ4pU6HAPkcEC_hS53fs4IpwIVIqgNqAsB32D1woBusc1pr1fjoOWIMHDkhXMxKGoO0x7taXu4ghWGcQRBQqt-F-uVtCslVg4Y-hZLcjsLxLf_OwgQEEmRxyX1ghA8NyLp-9DikxTPRbyNChqOERJaWXJcrrT3wvSyBG7hE",
    badge: "Best for Skin",
    benefit: "Antioxidant Shield",
    description: "Packed with active anthocyanins from dark organic mixed berries, paired with clean probiotic yogurt cultures to support the digestive-skin axis and clear juvenile skin flare-ups.",
    ingredients: [
      "3/4 cup unsweetened high-protein plant yogurt or Greek yogurt",
      "1/2 cup wild blackberries and wild blueberries (high anthocyanin count)",
      "1 tbsp unsalted organic sunflower seeds",
      "1 pinch organic ground Ceylon cinnamon",
      "1 tsp pure grade-A maple syrup"
    ],
    instructions: [
      "In a tall dessert glass, layer half of the clean probiotic Greek yogurt at the bottom.",
      "Add a generous layer of washed raw blackberries and blueberries.",
      "Spoon in the remaining probiotic yogurt to form a neat second layer.",
      "Sprinkle the magnesium-rich sunflower seeds and ground Ceylon cinnamon over the surface.",
      "Finish with a light drizzle of pure maple syrup and dig in with a long spoon!"
    ]
  },
  {
    id: "pick_zen",
    name: "Zen Quinoa Bowl",
    type: "Lunch",
    calories: 420,
    protein: 14,
    carbs: 60,
    fats: 10,
    prepTime: "12m",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJrnBFfFr87KOr_8l341_t2Au8Nlx-hT9Sza9FbgskBmBYTxEXULJe7FO5Hn7yXzvvs0vQ3MIwyxIbIv9Zqr352jNK77Jrxf1bdVbdcN21lpgfqCknyu6vtZ9tCs6mD7gYbWfNP-mfM1I9INpoNsOxV2Yc_yR3t0WZcsrfgmWel3jXCPFz-QB-_vEgeLOQ-qrDGdVOsC6ijOTlw5muLsZNy_GuIzPEiabn4vER5V8khn4vQ3AngfN-7B9UNezkOLVSizXOrZotNFA",
    badge: "Best for Focus",
    benefit: "Brain Power",
    description: "Why it's good: Rich in Omega-3s and fiber to keep your focus sharp during long study sessions.",
    ingredients: [
      "1/2 cup cooked organic white quinoa",
      "1/4 cup steamed broccoli florets",
      "1/4 cup shelled edamame beans",
      "1 tbsp flaxseeds (rich in safe plant-based Omega-3s)",
      "1 tbsp low-sodium tamari or soy sauce & ginger dressing"
    ],
    instructions: [
      "Warm up your pre-cooked quinoa base in a serving bowl.",
      "Steamt the fresh broccoli and shelled edamame for 3-4 minutes until vibrant green.",
      "Place broccoli and edamame adjacent to the quinoa base in the bowl.",
      "Drizzle with the clean ginger tamari dressing dressing evenly.",
      "Top off with a tablespoon of fresh ground flaxseeds for brain focus booster!"
    ]
  },
  {
    id: "pick_toast",
    name: "Power Toast",
    type: "Breakfast",
    calories: 310,
    protein: 16,
    carbs: 22,
    fats: 14,
    prepTime: "8m",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDq_50Teuu1Q9l7rFn3ZcmJxNCGNV89fTsnOv8rQt9-IjLExWXzjTiHS-514nFoj6os_gLtlZsvRlza-qyeZOt9huuUik1RcBQeG4C-1aFLsKavBjwBfK689YsqIcd7EF5KE_DAIH7UdPITEdBlmYkMNeriRNaE_eRcg7Y3yzKbKsVnu6l4PNULP2MIK_fNIdB1MRc5i2ioyTS0q-lKllaraVDsiqvIu_CKpmdwIA3NuDMQfjTzviLn6KtmywSHWmAqv5uS3xb4QTk",
    badge: "Strength",
    benefit: "Muscle Growth",
    description: "Good for: High in healthy fats, premium proteins, and fiber on golden sourdough toast.",
    ingredients: [
      "1 large slice organic whole-wheat artisanal sourdough toast",
      "1 large free-range organic room temperature egg",
      "1/4 cup crushed ripe avocado",
      "1 pinch organic red pepper chili flakes & pink salt",
      "1 tsp microgreens"
    ],
    instructions: [
      "Pop the sourdough slice in your toaster until crisp and golden brown.",
      "Gently mash the ripe avocado with a fork adding a drop of lime juice.",
      "Poach or soft-fry the egg until the yolk is still runny.",
      "Spread the mashed avocado over the crunchy toast, then position the egg over it.",
      "Garnish with organic chili flakes, salt, and microgreens!"
    ]
  },
  {
    id: "pick_blast",
    name: "Berry Blast Acai Bowl",
    type: "Snack",
    calories: 250,
    protein: 6,
    carbs: 48,
    fats: 5,
    prepTime: "6m",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMRqspXnIo5846l00IQ5_sRsg9Dk70WNKBOlCue5Gjc9d7IVGekhSS1lhkk7k6KjMosXCE6z2Jxwa554-3VKzuS80VAww3GFN51IgMqKCqguSE9rpKTH3EbiqplsJl1Oql5A2TS7_rQSPZmwuWPyCMdIGR8JHrEs20r60axfE0RhzY0z7TZTQL8cThDrcISHBvyXnJ5zntk4HdKeM43DKPmv0vveqQb3dyoaRdCgNvVHBmkxm_MwfXuPJqlBFtS2bu4M5rKKn2Dao",
    badge: "Energy",
    benefit: "All-day Energy",
    description: "Good for: Pure organic fruits with loaded antioxidants and natural sugars for a quick vital boost.",
    ingredients: [
      "1 frozen unsweetened acai superfruit pureed pack",
      "1/2 small frozen organic yellow banana",
      "1/4 cup unsweetened almond oat milk",
      "1 tbsp organic hemp seeds",
      "4-5 thin sliced ripe strawberries"
    ],
    instructions: [
      "In a high-speed blender, blend frozen acai, banana, and almond milk into a thick, premium sorbet-like puree.",
      "Transfer the purple acai sorbet into a cool bowl.",
      "Arrange strawberry slices neatly on top.",
      "Sprout raw hemp seeds over the fruit layout for amino acids.",
      "Serve cold immediately before it starts to melt!"
    ]
  },
  {
    id: "pick_salad",
    name: "Lean Lean Salad",
    type: "Lunch",
    calories: 390,
    protein: 32,
    carbs: 18,
    fats: 14,
    prepTime: "15m",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaOdm4SSQXxJxcXM0FSqC_dw1j-7HlyanXcQ-MjcDLvzj6vKpTiNHAzRV7ReI9K_gmUuvPea5eAu0sY3e0yXP9fRfJn1XxMclCoFH4r5V6hKw2KLWJQ_bTugb8OBW69XlaFV_QrIkWVp17TQpjHvreLrRwwNbiXSESBCyXNp4QJjwCwhC5pQ-I7wU1E55MqUFvL5N5HJ7GX0tap5kT8KYrmvZ7wEkGiZ49WNVDooPwvyUUQbjtZyZJYlGITwXbMSPrexA73_jj9qg",
    badge: "Pro Level",
    benefit: "Recovery",
    description: "Good for: Essential amino acids, lean grilled chicken, toasted walnuts, and sweet pomegranate.",
    ingredients: [
      "120g skinless roasted lean chicken breast, sliced",
      "2 cups shredded dark kale & washed green lettuce",
      "2 tbsp clean pomegranate arils",
      "6 fresh walnut halves, crushed",
      "1 tsp apple cider vinaigrette & Dijon mustard dressing"
    ],
    instructions: [
      "Toss the raw shredded kale in a teaspoon of lemon juice to soften up the leaves.",
      "Arrange the warm sliced chicken breast on top of the greens.",
      "Drizzle Dijon mustard and apple cider vinaigrette evenly.",
      "Scatter red pomegranate arils and crunchy crushed walnut halves for healthy fats.",
      "Serve warm or chilled for optimal post-workout recovery!"
    ]
  }
];

export const INITIAL_MILESTONES: Milestone[] = [
  {
    id: "ms_streak",
    name: "7-Day Streak",
    subtitle: "Consistency Champion",
    unlocked: true,
    colorType: "teal",
    iconName: "Flame"
  },
  {
    id: "ms_fruit",
    name: "Fruit Master",
    subtitle: "Logged fruits for 3 days",
    unlocked: true,
    colorType: "orange",
    iconName: "Apple"
  },
  {
    id: "ms_hydra",
    name: "Hydra King",
    subtitle: "8 glasses 3 days straight",
    unlocked: false,
    colorType: "gray",
    iconName: "Droplet"
  },
  {
    id: "ms_iron",
    name: "Iron Mind",
    subtitle: "Hit focus score 5 times",
    unlocked: false,
    colorType: "gray",
    iconName: "Sparkles"
  }
];

export const INITIAL_WEIGHT_HISTORY: WeightEntry[] = [
  { label: "Week 1", value: 66.9 },
  { label: "Week 2", value: 66.2 },
  { label: "Week 3", value: 65.5 },
  { label: "Today", value: 64.5 }
];

export const TEEN_HEALTH_HACKS = [
  {
    title: "Stay Hydrated for Focus!",
    body: "Drinking enough water doesn't just help your metabolism—it keeps your brain sharp for that math test tomorrow. Try swapping active sodas with ice-infused mineral water!",
    tag: "Teen Health Hack",
    url: "#"
  },
  {
    title: "Power Up Your Sleep Cycle",
    body: "Consistency is key. Going to sleep at the same hour regulates digestion signals and keeps your daylight energy 15% higher. Put screens away 30 minutes before bed!",
    tag: "Teen Health Hack",
    url: "#"
  },
  {
    title: "Fiber Hacks for Clean Energy",
    body: "Fiber delays carbohydrate release, keeping crashes away! Swapping white bread for artisan sourdough gives you sustained study focus for 4+ hours.",
    tag: "Teen Health Hack",
    url: "#"
  }
];

export const DEFAULT_STATE: AppState = {
  profile: {
    name: "Alex",
    age: 17,
    weight: 64.5,
    goal: "eat_better",
    avatarUrl: AVATARS[1].url // Default female runner profile
  },
  waterIntake: 6, // 6 glasses out of 8
  mealLogs: [...INITIAL_MEAL_PLAN],
  weightHistory: [...INITIAL_WEIGHT_HISTORY],
  streak: 5,
  challengeJoined: false,
  recipeSavedIds: []
};
