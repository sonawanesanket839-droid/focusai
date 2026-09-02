// FocusAI Data Model - Attention Training, Focus Improvement Metrics, 7-Day Challenges, Squads & Rewards

export const INITIAL_USER = {
  name: "Alex Rivera",
  handle: "@alex_deepfocus",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  focusScore: 72,
  focusScoreYesterday: 67,
  streakDays: 4,
  xp: 480,
  level: "Level 3: Deep Diver",
  nextLevelXp: 600,
  todayFocusMinutes: 102, // 1h 42m
  totalFocusMinutes: 860, // 14h 20m
  appSwitchesToday: 27,
  completedChallengesCount: 5,
  activeSquadsCount: 2,
  
  // Focus Improvement Metrics (Measurable stamina & context-switch reduction)
  metrics: {
    avgFocusTimeMinutes: 18,
    lastWeekAvgFocusMinutes: 11,
    focusImprovementPercent: 63, // +63% improvement
    switchesPerHour: 5.2,
    lastWeekSwitchesPerHour: 14.5,
    switchReductionPercent: 64, // -64% context switches
    focusConsistencyPercent: 88,
    deepSessionsCompleted: 14,
    personalBestMinutes: 52
  },

  // Recent XP Activity Feed
  xpHistory: [
    { id: 'xp1', title: 'Focus Session Completed (25m)', xp: 40, time: '20 min ago', tag: 'Session' },
    { id: 'xp2', title: 'Personal Best Record (52m)', xp: 100, time: 'Yesterday', tag: 'Milestone' },
    { id: 'xp3', title: 'Day 3: Zero-Switch Challenge', xp: 150, time: '2 days ago', tag: 'Challenge' },
    { id: 'xp4', title: '4-Day Focus Streak Maintained', xp: 80, time: 'Today', tag: 'Streak' }
  ]
};

// 7-Day Attention & Focus Challenges (Core Purpose)
export const FOCUS_CHALLENGES = [
  {
    id: "fc1",
    title: "7-Day Deep Focus Challenge",
    description: "Progressive neural stamina ladder from 15 min up to 45 min deep work sessions without breaking flow.",
    difficulty: "Medium",
    category: "Focus Training",
    totalDays: 7,
    currentDay: 4,
    progress: 57,
    xpReward: 350,
    timeRemaining: "3 days left",
    completed: false,
    days: [
      { day: 1, target: "15 min focus", done: true },
      { day: 2, target: "20 min focus", done: true },
      { day: 3, target: "20 min zero-switch", done: true },
      { day: 4, target: "25 min deep focus (Today)", done: false, active: true },
      { day: 5, target: "30 min single-task", done: false },
      { day: 6, target: "35 min deep flow", done: false },
      { day: 7, target: "45 min deep work sprint", done: false }
    ]
  },
  {
    id: "fc2",
    title: "25-Minute No-Switch Challenge",
    description: "Lock in with a single active window. Defeat the impulse to check WhatsApp, Instagram, or Discord for 25 minutes.",
    difficulty: "Easy",
    category: "Context Switching",
    totalDays: 1,
    currentDay: 1,
    progress: 0,
    xpReward: 80,
    timeRemaining: "Available now",
    completed: false,
    targetMinutes: 25
  },
  {
    id: "fc3",
    title: "45-Minute Deep Work Master",
    description: "Sustain uninterrupted executive function across a full academic or coding problem set.",
    difficulty: "Hard",
    category: "Deep Stamina",
    totalDays: 1,
    currentDay: 1,
    progress: 0,
    xpReward: 150,
    timeRemaining: "Available now",
    completed: false,
    targetMinutes: 45
  },
  {
    id: "fc4",
    title: "Distraction Recovery Protocol",
    description: "Successfully execute 3 consecutive 60-second breathing resets within 5 seconds of an attention break detection.",
    difficulty: "Medium",
    category: "Recovery",
    totalDays: 3,
    currentDay: 2,
    progress: 66,
    xpReward: 120,
    timeRemaining: "1 reset remaining",
    completed: false
  },
  {
    id: "fc5",
    title: "7-Day Focus Streak",
    description: "Complete at least one 25-minute deep focus block every single day for 7 consecutive days.",
    difficulty: "Hard",
    category: "Consistency",
    totalDays: 7,
    currentDay: 4,
    progress: 57,
    xpReward: 500,
    timeRemaining: "Day 4 active",
    completed: false
  },
  {
    id: "fc6",
    title: "Reduce Context Switching Challenge",
    description: "Keep app switches below 10 across your entire 2-hour evening study window.",
    difficulty: "Medium",
    category: "Context Switching",
    totalDays: 1,
    currentDay: 1,
    progress: 40,
    xpReward: 100,
    timeRemaining: "Active today",
    completed: false
  }
];

// Optional Skill Focus Missions (User chooses what to study; FocusAI trains their focus)
export const SKILL_FOCUS_MISSIONS = [
  {
    id: "sm1",
    title: "Learn Python — 7-Day Focus Mission",
    description: "Complete 7 structured 25-minute focus sprints on Python data structures & logic without context switching.",
    topic: "Coding",
    difficulty: "Medium",
    sprintsCount: 7,
    completedSprints: 3,
    xpReward: 250,
    progress: 43
  },
  {
    id: "sm2",
    title: "UI/UX Design Flow Mission",
    description: "Execute 5 dedicated deep focus sessions designing a dark futuristic design system.",
    topic: "Design",
    difficulty: "Easy",
    sprintsCount: 5,
    completedSprints: 4,
    xpReward: 180,
    progress: 80
  },
  {
    id: "sm3",
    title: "Robotics & Edge ML Mission",
    description: "45-minute deep work blocks reading sensor datasheets and writing low-latency C++ firmware.",
    topic: "Robotics",
    difficulty: "Hard",
    sprintsCount: 6,
    completedSprints: 2,
    xpReward: 300,
    progress: 33
  },
  {
    id: "sm4",
    title: "Chess Calculation & Focus Mission",
    description: "Train working memory through 4 intense tactical puzzle sessions without glance distractions.",
    topic: "Logic & Chess",
    difficulty: "Medium",
    sprintsCount: 4,
    completedSprints: 1,
    xpReward: 150,
    progress: 25
  }
];

// Squad Challenges (Social Accountability & Team Focus Goals)
export const SQUAD_CHALLENGES = [
  {
    id: "sq1",
    name: "Focus Squad Alpha",
    category: "Peer Accountability",
    weeklyFocusGoalHours: 10,
    currentWeeklyHours: 7.2,
    progress: 72,
    streakDays: 6,
    weeklyChallenge: "Complete 20 group focus hours with zero failed sprints.",
    members: [
      { name: "Alex Rivera", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80", focusHours: 2.8, role: "Squad Lead", status: "Focusing Now" },
      { name: "Maya Lin", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&fit=crop&q=80", focusHours: 2.1, role: "Hardware", status: "Goal Met" },
      { name: "Devon Chen", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&fit=crop&q=80", focusHours: 1.4, role: "CAD", status: "Sprint Complete" },
      { name: "Sara Noor", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&fit=crop&q=80", focusHours: 0.9, role: "Firmware", status: "Ready" }
    ],
    tasks: [
      { id: "st1", title: "Smart Dustbin Ultrasonic Circuit Calibration", status: "completed", assignedTo: "Maya Lin" },
      { id: "st2", title: "Mobile App Bluetooth Sync Protocol", status: "in_progress", assignedTo: "Alex Rivera" },
      { id: "st3", title: "Final Team Sprint Review", status: "not_started", assignedTo: "Devon Chen" }
    ]
  },
  {
    id: "sq2",
    name: "Autonomous Drone UI Squad",
    category: "Robotics & Frontend",
    weeklyFocusGoalHours: 8,
    currentWeeklyHours: 3.6,
    progress: 45,
    streakDays: 3,
    weeklyChallenge: "Maintain 85%+ squad focus consistency across all sessions.",
    members: [
      { name: "Alex Rivera", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80", focusHours: 1.5, role: "Frontend" },
      { name: "Liam Vance", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&fit=crop&q=80", focusHours: 1.2, role: "Systems" },
      { name: "Zoe Patel", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=80&fit=crop&q=80", focusHours: 0.9, role: "CV Engineer" }
    ],
    tasks: [
      { id: "st21", title: "HUD Pitch & Roll Gyro Canvas Render", status: "completed", assignedTo: "Alex Rivera" },
      { id: "st22", title: "WebSocket Telemetry Sync Engine", status: "in_progress", assignedTo: "Liam Vance" }
    ]
  }
];

// Rewards Store (Redeem Focus XP for Prototype Perks & Real Habit Reinforcement)
export const REWARDS_CATALOG = [
  {
    id: "rew1",
    title: "₹50 Learning Coupon",
    tag: "Prototype Reward",
    type: "coupon",
    costXP: 250,
    description: "Redeemable towards coding or design learning resources. Prototype partner coupon.",
    voucherCode: "FOCUS-LEARN-50X",
    unlocked: false,
    icon: "ticket"
  },
  {
    id: "rew2",
    title: "Premium Focus Challenge Pack",
    tag: "Gamification Unlock",
    type: "challenge_pack",
    costXP: 200,
    description: "Unlocks 5 high-intensity cognitive stamina drills & advanced distraction blocker presets.",
    voucherCode: "CHALLENGE-PACK-PRO",
    unlocked: false,
    icon: "zap"
  },
  {
    id: "rew3",
    title: "Exclusive Cyber Focus Theme",
    tag: "Digital Asset",
    type: "soundscape",
    costXP: 150,
    description: "Unlocks procedural 40Hz Gamma soundscape audio and custom Neon Emerald interface.",
    voucherCode: "CYBER-SOUND-40HZ",
    unlocked: true,
    icon: "headphones"
  },
  {
    id: "rew4",
    title: "Skill Mission Fast-Track Unlock",
    tag: "Mission Pass",
    type: "mission_unlock",
    costXP: 300,
    description: "Instant access to all 4 multi-day Skill Focus Missions (Python, UI/UX, Robotics, Chess).",
    voucherCode: "MISSION-PASS-ALL",
    unlocked: false,
    icon: "award"
  },
  {
    id: "rew5",
    title: "Campus Cafe Reward Perk",
    tag: "Demo Reward",
    type: "campus_perk",
    costXP: 400,
    description: "Complimentary beverage voucher for hitting a 7-day focus streak. Prototype demo reward.",
    voucherCode: "CAMPUS-CAFE-FOCUS",
    unlocked: false,
    icon: "coffee"
  }
];

export const INITIAL_APP_SWITCHES = [
  { time: "7:14 PM", from: "VS Code", to: "Instagram", duration: "12m doomscroll", category: "Social" },
  { time: "7:28 PM", from: "Instagram", to: "YouTube Shorts", duration: "18m loop", category: "Video" },
  { time: "7:49 PM", from: "YouTube", to: "WhatsApp Web", duration: "6m chats", category: "Messaging" },
  { time: "8:05 PM", from: "WhatsApp", to: "Discord", duration: "9m server banter", category: "Community" },
  { time: "8:22 PM", from: "Discord", to: "VS Code", duration: "4m (low focus)", category: "Dev" },
  { time: "8:41 PM", from: "VS Code", to: "Instagram", duration: "8m reels", category: "Social" }
];

export const WEEKLY_DATA = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  focusScores: [62, 68, 65, 74, 70, 67, 72],
  focusHours: [1.2, 1.8, 1.5, 2.4, 2.1, 1.3, 1.7],
  appSwitches: [42, 35, 38, 24, 29, 44, 27]
};

export const BADGES_DATA = [
  { id: "b1", title: "Hyperfocus Novice", desc: "Completed first 25m session without switching", icon: "zap", unlocked: true, date: "2 days ago" },
  { id: "b2", title: "Dopamine Resistor", desc: "Dismissed 5 simulated doomscroll loops", icon: "shield-alert", unlocked: true, date: "Yesterday" },
  { id: "b3", title: "Deep Work Flow", desc: "Maintained a 4-day active training streak", icon: "flame", unlocked: true, date: "Today" },
  { id: "b4", title: "Code Ninja", desc: "Solved 5 interactive focus challenges", icon: "terminal", unlocked: true, date: "3 days ago" },
  { id: "b5", title: "Centurion Focus", desc: "Accumulated 1,000+ total focus minutes", icon: "award", unlocked: false, date: "In Progress (86%)" },
  { id: "b6", title: "Squad Anchor", desc: "Contributed 10+ hours to squad weekly goals", icon: "users", unlocked: true, date: "1 day ago" }
];