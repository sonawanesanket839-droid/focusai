// Dashboard Page Component with Focus Score, App Switch Telemetry, AI Insight, and Weekly Chart

export function renderDashboardPage(state) {
  const { user, appSwitches, weeklyData, timer, lastTelemetryTime } = state;
  const hours = Math.floor(user.todayFocusMinutes / 60);
  const mins = user.todayFocusMinutes % 60;
  const focusTimeFormatted = `${hours}h ${mins}m`;

  const scoreDelta = user.focusScore - user.focusScoreYesterday;
  const scoreDeltaSign = scoreDelta >= 0 ? `+${scoreDelta}` : `${scoreDelta}`;

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      <!-- Top Greeting & Header Bar -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div class="flex items-center space-x-2">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-white">
              Hey, <span class="text-cyan-400">${user.name.split(' ')[0]}</span> 👋
            </h1>
            <span class="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
              ${user.level}
            </span>
          </div>
          <div class="flex items-center space-x-2 text-xs text-slate-400 mt-1 font-mono">
            <span>Neural telemetry active</span>
            <span>•</span>
            <span class="text-emerald-400 flex items-center space-x-1">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Last analyzed ${lastTelemetryTime || '2 min ago'}</span>
            </span>
          </div>
        </div>

        <!-- Quick Top Action Buttons -->
        <div class="flex items-center space-x-3">
          <button 
            onclick="window.__focusApp.navigate('focus')"
            class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-glow-cyan transition-all flex items-center space-x-2"
          >
            <i data-lucide="play" class="w-4 h-4 fill-current"></i>
            <span>Start Focus Session</span>
          </button>
          
          <button 
            onclick="window.__focusApp.simulateDistraction()"
            class="px-3.5 py-2.5 rounded-xl bg-slate-900 border border-rose-500/30 text-rose-300 text-xs font-medium hover:bg-rose-500/10 transition-all flex items-center space-x-1.5"
            title="Simulate Real-time Distraction Trigger"
          >
            <i data-lucide="shield-alert" class="w-4 h-4 text-rose-400"></i>
            <span class="hidden sm:inline">Test Intervention</span>
          </button>
        </div>
      </div>

      <!-- Hero Metrics Grid (Focus Score, Focus Time, Streak, App Switches, Challenges) -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <!-- Card 1: Focus Score -->
        <div class="glass-card p-5 rounded-2xl border border-slate-800 relative overflow-hidden group hover:border-cyan-500/40 transition-all">
          <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <i data-lucide="gauge" class="w-16 h-16 text-cyan-400"></i>
          </div>
          <div class="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span>AI FOCUS SCORE</span>
            <span class="text-emerald-400 font-bold">${scoreDeltaSign} vs yesterday</span>
          </div>
          <div class="flex items-baseline space-x-2">
            <span class="text-4xl font-extrabold text-cyan-400 font-mono">${user.focusScore}</span>
            <span class="text-slate-400 text-sm font-mono">/100</span>
          </div>
          <div class="w-full bg-slate-800/80 h-2 rounded-full mt-4 overflow-hidden">
            <div class="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-500" style="width: ${user.focusScore}%"></div>
          </div>
          <p class="text-[11px] text-slate-400 mt-2 font-mono">Status: <span class="text-cyan-300 font-medium">Deep Flow State</span></p>
        </div>

        <!-- Card 2: Today's Focus Time -->
        <div class="glass-card p-5 rounded-2xl border border-slate-800 relative overflow-hidden group hover:border-indigo-500/40 transition-all">
          <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <i data-lucide="clock" class="w-16 h-16 text-indigo-400"></i>
          </div>
          <div class="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span>TODAY'S FOCUS TIME</span>
            <span class="text-indigo-400 font-bold">+25m target</span>
          </div>
          <div class="flex items-baseline space-x-2">
            <span class="text-4xl font-extrabold text-indigo-300 font-mono">${focusTimeFormatted}</span>
          </div>
          <div class="w-full bg-slate-800/80 h-2 rounded-full mt-4 overflow-hidden">
            <div class="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full" style="width: ${Math.min(100, Math.round((user.todayFocusMinutes / 120) * 100))}%"></div>
          </div>
          <p class="text-[11px] text-slate-400 mt-2 font-mono">Target: 2h 00m daily deep work</p>
        </div>

        <!-- Card 3: App Switches -->
        <div class="glass-card p-5 rounded-2xl border border-slate-800 relative overflow-hidden group hover:border-amber-500/40 transition-all">
          <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <i data-lucide="split" class="w-16 h-16 text-amber-400"></i>
          </div>
          <div class="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span>APP SWITCHES</span>
            <span class="text-amber-400 font-bold">-18% vs avg</span>
          </div>
          <div class="flex items-baseline space-x-2">
            <span class="text-4xl font-extrabold text-amber-300 font-mono">${user.appSwitchesToday}</span>
            <span class="text-xs text-slate-400 font-mono">switches</span>
          </div>
          <div class="w-full bg-slate-800/80 h-2 rounded-full mt-4 overflow-hidden">
            <div class="bg-gradient-to-r from-amber-500 to-rose-500 h-full rounded-full" style="width: ${Math.min(100, Math.round((user.appSwitchesToday / 50) * 100))}%"></div>
          </div>
          <p class="text-[11px] text-slate-400 mt-2 font-mono">Attention Tax: ~14m lost recovery</p>
        </div>

        <!-- Card 4: Streak & XP -->
        <div class="glass-card p-5 rounded-2xl border border-slate-800 relative overflow-hidden group hover:border-fuchsia-500/40 transition-all">
          <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <i data-lucide="flame" class="w-16 h-16 text-fuchsia-400"></i>
          </div>
          <div class="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span>CURRENT STREAK</span>
            <span class="text-fuchsia-400 font-bold">${user.xp} XP</span>
          </div>
          <div class="flex items-baseline space-x-2">
            <span class="text-4xl font-extrabold text-fuchsia-300 font-mono">${user.streakDays}</span>
            <span class="text-sm text-slate-400 font-mono">Days 🔥</span>
          </div>
          <div class="w-full bg-slate-800/80 h-2 rounded-full mt-4 overflow-hidden">
            <div class="bg-gradient-to-r from-fuchsia-500 to-pink-500 h-full rounded-full" style="width: ${Math.min(100, (user.xp % 200) / 2)}%"></div>
          </div>
          <p class="text-[11px] text-slate-400 mt-2 font-mono">${user.completedChallengesCount} challenges completed</p>
        </div>

      </div>

      <!-- AI Insight Banner & Recommended Action -->
      <div class="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-purple-950/30 to-slate-900 border border-cyan-500/30 relative overflow-hidden shadow-glow-cyan">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="flex items-start space-x-4">
            <div class="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 shrink-0">
              <i data-lucide="sparkles" class="w-5 h-5"></i>
            </div>
            <div>
              <div class="flex items-center space-x-2">
                <span class="text-xs font-mono font-bold uppercase text-cyan-400">Zenith AI Focus Insight</span>
                <span class="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono">Updated ${lastTelemetryTime}</span>
              </div>
              <p class="text-sm sm:text-base text-slate-100 mt-1 font-medium">
                "You switch apps frequently between <span class="text-cyan-300 font-semibold">7–9 PM</span>. A 20-minute focused session may help."
              </p>
            </div>
          </div>

          <div class="flex items-center space-x-3 shrink-0">
            <button 
              onclick="window.__focusApp.navigate('focus')"
              class="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-glow-cyan flex items-center space-x-2"
            >
              <i data-lucide="zap" class="w-4 h-4 fill-current"></i>
              <span>Start Focus Session</span>
            </button>
            <button 
              onclick="window.__focusApp.toggleFloatingChat(true)"
              class="px-4 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-medium transition-all flex items-center space-x-1.5"
            >
              <i data-lucide="bot" class="w-3.5 h-3.5 text-cyan-400"></i>
              <span>Ask Zenith</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Middle Grid: Weekly Attention Trends Chart & Real-time App Switches Log -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Left 2 Cols: Weekly Analytics Chart -->
        <div class="lg:col-span-2 glass-card p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h2 class="text-base font-bold text-white">Weekly Focus Dynamics</h2>
              <p class="text-xs text-slate-400 font-mono">Attention Score vs Context Switches</p>
            </div>
            <div class="flex items-center space-x-3 text-xs font-mono">
              <span class="flex items-center space-x-1 text-cyan-400">
                <span class="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"></span>
                <span>Focus Score</span>
              </span>
              <span class="flex items-center space-x-1 text-amber-400">
                <span class="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span>
                <span>App Switches</span>
              </span>
            </div>
          </div>

          <div class="relative h-64 w-full">
            <canvas id="weeklyFocusChart"></canvas>
          </div>

          <div class="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800/80 text-center text-xs font-mono">
            <div>
              <div class="text-slate-400">Weekly Avg Score</div>
              <div class="text-cyan-300 font-bold text-sm mt-0.5">69.7/100</div>
            </div>
            <div>
              <div class="text-slate-400">Deep Work Total</div>
              <div class="text-white font-bold text-sm mt-0.5">12h 45m</div>
            </div>
            <div>
              <div class="text-slate-400">Best Focus Day</div>
              <div class="text-emerald-400 font-bold text-sm mt-0.5">Thursday (74)</div>
            </div>
          </div>
        </div>

        <!-- Right 1 Col: App Switching Behavioral Stream -->
        <div class="glass-card p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-base font-bold text-white">Recent App Switches</h2>
              <span class="text-xs font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20">Live</span>
            </div>
            <p class="text-xs text-slate-400 mb-4">Simulated telemetry of rapid dopamine loops detected today:</p>

            <div class="space-y-3">
              ${appSwitches.map((item, idx) => `
                <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between text-xs hover:border-slate-700 transition-all">
                  <div class="flex items-center space-x-2.5 truncate">
                    <span class="w-1.5 h-1.5 rounded-full ${idx < 2 ? 'bg-rose-400 animate-pulse' : 'bg-slate-500'}"></span>
                    <div>
                      <div class="font-medium text-slate-200">${item.from} → <span class="text-amber-300 font-semibold">${item.to}</span></div>
                      <div class="text-[10px] text-slate-400 font-mono">${item.duration}</div>
                    </div>
                  </div>
                  <span class="text-[10px] text-slate-400 font-mono shrink-0">${item.time}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="mt-4 pt-3 border-t border-slate-800 text-center">
            <button 
              onclick="window.__focusApp.startBreathingReset()"
              class="text-xs text-purple-400 hover:text-purple-300 font-mono flex items-center justify-center space-x-1.5 w-full py-1.5"
            >
              <i data-lucide="wind" class="w-3.5 h-3.5"></i>
              <span>Calm switching loop with 60s reset</span>
            </button>
          </div>
        </div>

      </div>

      <!-- Quick Challenge & Active Project Shortlist -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <!-- Quick Challenge Card -->
        <div class="glass-card p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div class="space-y-1">
            <span class="text-[10px] font-mono uppercase text-amber-400 font-bold px-2 py-0.5 rounded bg-amber-500/10">Recommended Mini-Drill</span>
            <h3 class="text-base font-bold text-white">Debug This JavaScript Function</h3>
            <p class="text-xs text-slate-400">10 min • Medium • +20 XP reward</p>
          </div>
          <button 
            onclick="window.__focusApp.openChallenge('c1')"
            class="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold transition-all shrink-0"
          >
            Start Drill
          </button>
        </div>

        <!-- Active Project Card -->
        <div class="glass-card p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div class="space-y-1">
            <span class="text-[10px] font-mono uppercase text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-500/10">Collaborative Sprint</span>
            <h3 class="text-base font-bold text-white">Smart Dustbin with IoT & AI</h3>
            <p class="text-xs text-slate-400">Task: Mobile App In-Progress • 72% done</p>
          </div>
          <button 
            onclick="window.__focusApp.navigate('projects')"
            class="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold transition-all shrink-0"
          >
            Open Project
          </button>
        </div>

      </div>

    </div>
  `;
}