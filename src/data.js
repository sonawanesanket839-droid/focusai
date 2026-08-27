// Mock behavioral data, challenges, projects, and coach knowledge

export const INITIAL_USER = {
  name: "Alex Rivera",
  handle: "@alex_deepfocus",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  focusScore: 72,
  focusScoreYesterday: 67,
  streakDays: 4,
  xp: 480,
  level: "Level 3: Deep Diver",
  todayFocusMinutes: 102, // 1h 42m
  totalFocusMinutes: 860, // 14h 20m
  appSwitchesToday: 27,
  completedChallengesCount: 12,
  activeProjectsCount: 3,
};

export const INITIAL_APP_SWITCHES = [
  { time: "7:14 PM", from: "VS Code", to: "Instagram", duration: "12m doomscroll", category: "Social" },
  { time: "7:28 PM", from: "Instagram", to: "YouTube Shorts", duration: "18m loop", category: "Video" },
  { time: "7:49 PM", from: "YouTube", to: "WhatsApp Web", duration: "6m chats", category: "Messaging" },
  { time: "8:05 PM", from: "WhatsApp", to: "Discord", duration: "9m server banter", category: "Community" },
  { time: "8:22 PM", from: "Discord", to: "VS Code", duration: "4m (low focus)", category: "Dev" },
  { time: "8:41 PM", from: "VS Code", to: "Instagram", duration: "8m reels", category: "Social" }
];

export const HOURLY_SWITCH_HEATMAP = [
  { hour: "10 AM", switches: 4, level: "low" },
  { hour: "12 PM", switches: 8, level: "medium" },
  { hour: "2 PM", switches: 5, level: "low" },
  { hour: "4 PM", switches: 9, level: "medium" },
  { hour: "6 PM", switches: 14, level: "high" },
  { hour: "7 PM", switches: 24, level: "critical" },
  { hour: "8 PM", switches: 28, level: "critical" },
  { hour: "9 PM", switches: 16, level: "high" }
];

export const WEEKLY_DATA = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  focusScores: [62, 68, 65, 74, 70, 67, 72],
  focusHours: [1.2, 1.8, 1.5, 2.4, 2.1, 1.3, 1.7],
  appSwitches: [42, 35, 38, 24, 29, 44, 27]
};

export const CHALLENGES_DATA = [
  {
    id: "c1",
    category: "Coding",
    title: "Debug This JavaScript Function",
    description: "Find the off-by-one array boundary bug in this binary search implementation.",
    difficulty: "Medium",
    timeMinutes: 10,
    xpReward: 20,
    codeSnippet: `function binarySearch(arr, target) {
  let low = 0;
  let high = arr.length; // BUG: Should be arr.length - 1

  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    if (arr[mid] === target) return mid;
    else if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
    solutionExplanation: "Changing high to arr.length - 1 prevents accessing an out-of-bounds undefined index when calculating mid.",
    testOptions: [
      { id: "opt1", text: "Change 'high = arr.length' to 'high = arr.length - 1'", correct: true },
      { id: "opt2", text: "Change 'low <= high' to 'low < high'", correct: false },
      { id: "opt3", text: "Change 'mid + 1' to 'mid'", correct: false },
      { id: "opt4", text: "Change 'arr[mid] === target' to 'arr[mid] == null'", correct: false }
    ]
  },
  {
    id: "c2",
    category: "Coding",
    title: "CSS Flexbox Center Mastery",
    description: "Align a hero modal both horizontally and vertically using modern flex utilities.",
    difficulty: "Easy",
    timeMinutes: 5,
    xpReward: 15,
    testOptions: [
      { id: "opt1", text: "display: flex; justify-content: center; align-items: center;", correct: true },
      { id: "opt2", text: "display: block; margin: 0 auto; text-align: center;", correct: false },
      { id: "opt3", text: "float: left; width: 100%; height: 100%;", correct: false }
    ]
  },
  {
    id: "c3",
    category: "Robotics",
    title: "Ultrasonic Sensor Thresholding",
    description: "Calculate the proper trigger delay in microseconds for a HC-SR04 sonar pulse.",
    difficulty: "Medium",
    timeMinutes: 8,
    xpReward: 25,
    testOptions: [
      { id: "opt1", text: "10 microseconds trigger pulse (HIGH)", correct: true },
      { id: "opt2", text: "500 milliseconds trigger pulse", correct: false },
      { id: "opt3", text: "0.1 nanosecond pulse", correct: false }
    ]
  },
  {
    id: "c4",
    category: "Design",
    title: "Glassmorphism Contrast Ratio Test",
    description: "Evaluate WCAG AA 4.5:1 text readability over a blurred dark violet backdrop.",
    difficulty: "Easy",
    timeMinutes: 5,
    xpReward: 15,
    testOptions: [
      { id: "opt1", text: "Use pure white #FFFFFF with subtle text-shadow against rgba(18,20,31,0.85)", correct: true },
      { id: "opt2", text: "Use 50% opacity dark grey #444444 on dark violet", correct: false },
      { id: "opt3", text: "Use neon red on pure black with 0.2 opacity", correct: false }
    ]
  },
  {
    id: "c5",
    category: "Business",
    title: "Gen-Z Micro-SaaS Pricing Strategy",
    description: "Determine the best conversion funnel model for a student-focused AI tool.",
    difficulty: "Hard",
    timeMinutes: 12,
    xpReward: 30,
    testOptions: [
      { id: "opt1", text: "Freemium with viral collaborative features + $4.99/mo Pro focus streak perks", correct: true },
      { id: "opt2", text: "$499 upfront annual enterprise license only", correct: false },
      { id: "opt3", text: "Ad-supported popups interrupting active study sessions", correct: false }
    ]
  },
  {
    id: "c6",
    category: "Mathematics",
    title: "Fibonacci Sequence Matrix Power",
    description: "Identify the time complexity of computing the nth Fibonacci number using Fast Matrix Exponentiation.",
    difficulty: "Hard",
    timeMinutes: 10,
    xpReward: 35,
    testOptions: [
      { id: "opt1", text: "O(log n)", correct: true },
      { id: "opt2", text: "O(2^n)", correct: false },
      { id: "opt3", text: "O(n^2)", correct: false }
    ]
  },
  {
    id: "c7",
    category: "Puzzles",
    title: "Context-Switching Memory Grid",
    description: "Recall the 4-icon sequence without shifting your visual attention away.",
    difficulty: "Easy",
    timeMinutes: 5,
    xpReward: 15,
    testOptions: [
      { id: "opt1", text: "⚡ Lightning -> 🧠 Brain -> 🎯 Target -> 🚀 Rocket", correct: true },
      { id: "opt2", text: "🚀 Rocket -> ⚡ Lightning -> 🎯 Target -> 🧠 Brain", correct: false },
      { id: "opt3", text: "🎯 Target -> 🚀 Rocket -> ⚡ Lightning -> 🧠 Brain", correct: false }
    ]
  }
];

export const INITIAL_PROJECTS = [
  {
    id: "p1",
    title: "Smart Dustbin with IoT & AI",
    description: "An automated waste classification system using ultrasonic sensors, servo motors, and lightweight edge vision.",
    category: "Hardware & AI",
    progress: 72,
    members: [
      { name: "Alex Rivera", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80", role: "Lead Dev" },
      { name: "Maya Lin", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&fit=crop&q=80", role: "Hardware" },
      { name: "Devon Chen", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&fit=crop&q=80", role: "CAD Design" },
      { name: "Sara Noor", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&fit=crop&q=80", role: "Firmware" }
    ],
    tasks: [
      { id: "t1", title: "Literature Research & Sensor Benchmarking", status: "completed", assignedTo: "Alex Rivera", focusMinutesSpent: 65 },
      { id: "t2", title: "ESP32 Circuit Schematics & PCB Layout", status: "completed", assignedTo: "Maya Lin", focusMinutesSpent: 90 },
      { id: "t3", title: "Flutter / React Native Mobile Dashboard", status: "in_progress", assignedTo: "Alex Rivera", focusMinutesSpent: 45 },
      { id: "t4", title: "Hardware Ultrasonic Calibration & Test Run", status: "not_started", assignedTo: "Devon Chen", focusMinutesSpent: 0 }
    ]
  },
  {
    id: "p2",
    title: "Autonomous Drone Flight UI",
    description: "Real-time telemetry HUD with obstacle detection overlays and low-latency WebRTC video stream.",
    category: "Robotics & Frontend",
    progress: 45,
    members: [
      { name: "Alex Rivera", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80", role: "Frontend" },
      { name: "Liam Vance", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&fit=crop&q=80", role: "Systems" },
      { name: "Zoe Patel", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=80&fit=crop&q=80", role: "Computer Vision" }
    ],
    tasks: [
      { id: "t21", title: "HUD Pitch & Roll Gyro Canvas Render", status: "completed", assignedTo: "Alex Rivera", focusMinutesSpent: 50 },
      { id: "t22", title: "WebSocket Telemetry Sync Engine", status: "in_progress", assignedTo: "Liam Vance", focusMinutesSpent: 30 },
      { id: "t23", title: "YOLOv8 Edge Model Quantization", status: "not_started", assignedTo: "Zoe Patel", focusMinutesSpent: 0 }
    ]
  },
  {
    id: "p3",
    title: "FocusAI Mobile Sidecar Companion",
    description: "Lightweight smartwatch integration notifying users whenever heart rate / app-switch anomaly occurs.",
    category: "Fullstack App",
    progress: 30,
    members: [
      { name: "Alex Rivera", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80", role: "Product" },
      { name: "Kiran Rao", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&fit=crop&q=80", role: "Mobile Eng" }
    ],
    tasks: [
      { id: "t31", title: "Bluetooth LE sync protocol architecture", status: "completed", assignedTo: "Kiran Rao", focusMinutesSpent: 40 },
      { id: "t32", title: "Haptic vibration trigger patterns for interventions", status: "in_progress", assignedTo: "Alex Rivera", focusMinutesSpent: 25 },
      { id: "t33", title: "Apple Watch / Wear OS Complication UI", status: "not_started", assignedTo: "Kiran Rao", focusMinutesSpent: 0 }
    ]
  }
];

export const BADGES_DATA = [
  { id: "b1", title: "Hyperfocus Novice", desc: "Completed first 25m session without switching", icon: "zap", unlocked: true, date: "2 days ago" },
  { id: "b2", title: "Dopamine Resistor", desc: "Dismissed 5 simulated doomscroll loops", icon: "shield-alert", unlocked: true, date: "Yesterday" },
  { id: "b3", title: "Deep Work Flow", desc: "Maintained a 4-day active training streak", icon: "flame", unlocked: true, date: "Today" },
  { id: "b4", title: "Code Ninja", desc: "Solved 5 interactive coding challenges", icon: "terminal", unlocked: true, date: "3 days ago" },
  { id: "b5", title: "Centurion Focus", desc: "Accumulated 1,000+ total focus minutes", icon: "award", unlocked: false, date: "In Progress (86%)" },
  { id: "b6", title: "Project Anchor", desc: "Collaborated on 3+ active engineering projects", icon: "users", unlocked: true, date: "1 day ago" }
];
