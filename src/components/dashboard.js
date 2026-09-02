// Focus Improvement Dashboard Component with Before vs After Telemetry & SIH Hierarchy

export function renderDashboardPage(state) {
  const { user, appSwitches, weeklyData, lastTelemetryTime } = state;
  const { metrics, beforeAfter, xpHistory } = user;

  const hours = Math.floor(user.todayFocusMinutes / 60);
  const mins = user.todayFocusMinutes % 60;
  const focusTimeFormatted = `${hours}h ${mins}m`;

  const levelProgress = Math.min(100, Math.round((user.xp / user.nextLevelXp) * 100));

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      <!-- Top Priority 1: SIH Live Demo Tour Banner (Judge Evaluation Showcase) -->
      <div class="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-cyan-950/70 via-indigo-950/60 to-purple-950/70 border border-cyan-500/50 shadow-2xl relative overflow-hidden">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div class="space-y-1.5">
            <div class="flex items-center space-x-2">
              <span class="px-3 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-extrabold tracking-wider border border-cyan-500/40">
                SIH DEMO READY
              </span>
              <span class="text-xs text-slate-300 font-mono">• 60–90 Second Live Evaluator</span>
            </div>
            <h2 class="text-xl sm:text-2xl font-extrabold text-white">
              60-Second Attention Training Live Demo
            </h2>
            <p class="text-xs text-slate-300 font-mono">
              Problem (Switches) → Detection → AI Intervention → Deep Focus → Score Surge (+4) → Challenge Day 4/7 → Reward Unlocked
            </p>
          </div>

          <button 
            onclick="window.__focusApp.startSIHDemoTour()"
            class="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-glow-cyan hover:scale-[1.02] transition-all flex items-center justify-center space-x-2 shrink-0 group"
          >
            <i data-lucide="play-circle" class="w-4 h-4 fill-current"></i>
            <span>Run 1-Click SIH Live Demo</span>
            <i data-lucide="arrow-right" class="w-4 h-4 transition-transform group-hover:translate-x-1"></i>
          </button>
        </div>
      </div>

      <!-- Header & Quick Launch Bar -->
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
            <span>Neural Attention Monitoring Active</span>
            <span>•</span>
            <span class="text-emerald-400 flex items-center space-x-1">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>Last analyzed ${lastTelemetryTime}</span>
            </span>
          </div>
        </div>

        <div class="flex items-center space-x-3">
          <button 
            onclick="window.__focusApp.navigate('focus')"
            class="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-glow-cyan transition-all flex items-center space-x-2"
          >
            <i data-lucide="zap" class="w-4 h-4 fill-current"></i>
            <span>Start Deep Focus Session</span>
          </button>

          <button 
            onclick="window.__focusApp.simulateDistraction()"
            class="px-3.5 py-2.5 rounded-xl bg-slate-900 border border-rose-500/30 text-rose-300 text-xs font-medium hover:bg-rose-500/10 transition-all flex items-center space-x-1.5"
            title="Simulate Distraction Spike"
          >
            <i data-lucide="shield-alert" class="w-4 h-4 text-rose-400"></i>
            <span class="hidden sm:inline">Test Intervene</span>
          </button>
        </div>
      </div>

      <!-- Priority 2: Core Focus & Context Switching Telemetry Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <!-- Focus Score -->
        <div class="glass-card p-5 rounded-3xl border border-slate-800 relative overflow-hidden group hover:border-cyan-500/40 transition-all">
          <div class="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span>AI FOCUS SCORE</span>
            <span class="text-emerald-400 font-bold">+5 vs yesterday</span>
          </div>
          <div class="flex items-baseline space-x-2">
            <span class="text-4xl font-extrabold text-cyan-400 font-mono">${user.focusScore}</span>
            <span class="text-slate-400 text-xs font-mono">/100</span>
          </div>
          <p class="text-[11px] text-slate-400 mt-2 font-mono">
            State: <span class="text-cyan-300 font-medium">Deep Flow Tier</span>
          </p>
          <div class="w-full bg-slate-800/80 h-1.5 rounded-full mt-3 overflow-hidden">
            <div class="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full" style="width: ${user.focusScore}%"></div>
          </div>
        </div>

        <!-- Context Switches / Hr -->
        <div class="glass-card p-5 rounded-3xl border border-slate-800 relative overflow-hidden group hover:border-emerald-500/40 transition-all">
          <div class="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span>CONTEXT SWITCHES</span>
            <span class="text-emerald-400 font-bold">-64% reduction</span>
          </div>
          <div class="flex items-baseline space-x-2">
            <span class="text-4xl font-extrabold text-emerald-300 font-mono">${metrics.switchesPerHour}</span>
            <span class="text-slate-400 text-xs font-mono">switches/hr</span>
          </div>
          <p class="text-[11px] text-slate-400 mt-2 font-mono">
            Dropped from <strong class="text-slate-300">14.0/hr</strong> baseline
          </p>
          <div class="w-full bg-slate-800/80 h-1.5 rounded-full mt-3 overflow-hidden">
            <div class="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full" style="width: ${Math.min(100, Math.round((metrics.switchesPerHour / 15) * 100))}%"></div>
          </div>
        </div>

        <!-- Avg Uninterrupted Focus Duration -->
        <div class="glass-card p-5 rounded-3xl border border-slate-800 relative overflow-hidden group hover:border-indigo-500/40 transition-all">
          <div class="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span>AVG UNINTERRUPTED FOCUS</span>
            <span class="text-indigo-400 font-bold">+118% increase</span>
          </div>
          <div class="flex items-baseline space-x-2">
            <span class="text-4xl font-extrabold text-indigo-300 font-mono">${metrics.avgFocusTimeMinutes} min</span>
            <span class="text-slate-400 text-xs font-mono">/ session</span>
          </div>
          <p class="text-[11px] text-slate-400 mt-2 font-mono">
            Personal Best: <strong class="text-indigo-200">${metrics.personalBestMinutes} min</strong>
          </p>
          <div class="w-full bg-slate-800/80 h-1.5 rounded-full mt-3 overflow-hidden">
            <div class="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full" style="width: ${Math.min(100, (metrics.avgFocusTimeMinutes / 30) * 100)}%"></div>
          </div>
        </div>

        <!-- Focus Streak & Consistency -->
        <div class="glass-card p-5 rounded-3xl border border-slate-800 relative overflow-hidden group hover:border-amber-500/40 transition-all">
          <div class="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span>FOCUS CONSISTENCY</span>
            <span class="text-amber-400 font-bold">${user.streakDays}d Streak 🔥</span>
          </div>
          <div class="flex items-baseline space-x-2">
            <span class="text-4xl font-extrabold text-amber-300 font-mono">${metrics.focusConsistencyPercent}%</span>
          </div>
          <p class="text-[11px] text-slate-400 mt-2 font-mono">
            ${metrics.deepSessionsCompleted} Deep Sessions Completed
          </p>
          <div class="w-full bg-slate-800/80 h-1.5 rounded-full mt-3 overflow-hidden">
            <div class="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full" style="width: ${metrics.focusConsistencyPercent}%"></div>
          </div>
        </div>

      </div>

      <!-- Priority 3: Crucial "Before vs After FocusAI" Visual Comparison Card (SIH Highlight) -->
      <div class="glass-card p-6 sm:p-8 rounded-3xl border border-cyan-500/40 shadow-2xl relative overflow-hidden">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-1.5">
              <i data-lucide="scale" class="w-3.5 h-3.5"></i>
              <span>MEASURED IMPROVEMENT IN SUSTAINED ATTENTION</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              Before vs After FocusAI Attention Training
            </h3>
          </div>
          <span class="text-[11px] font-mono px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-slate-400 shrink-0">
            Prototype simulation telemetry
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <!-- BEFORE FOCUSAI -->
          <div class="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-3">
            <div class="flex items-center justify-between font-mono text-xs text-rose-300 font-bold border-b border-rose-500/30 pb-2">
              <span>BEFORE FOCUSAI</span>
              <span class="text-[10px] uppercase text-slate-400 font-normal">Baseline Habits</span>
            </div>
            <div class="grid grid-cols-3 gap-2 text-center font-mono">
              <div class="p-2.5 rounded-xl bg-slate-950/80">
                <div class="text-[10px] text-slate-400">Avg Focus</div>
                <div class="text-lg font-bold text-rose-300 mt-0.5">${beforeAfter.before.avgFocusMinutes} min</div>
              </div>
              <div class="p-2.5 rounded-xl bg-slate-950/80">
                <div class="text-[10px] text-slate-400">Switches</div>
                <div class="text-lg font-bold text-rose-300 mt-0.5">${beforeAfter.before.switchesPerHour}/hr</div>
              </div>
              <div class="p-2.5 rounded-xl bg-slate-950/80">
                <div class="text-[10px] text-slate-400">Consistency</div>
                <div class="text-lg font-bold text-rose-300 mt-0.5">${beforeAfter.before.focusConsistencyPercent}%</div>
              </div>
            </div>
            <p class="text-[11px] text-slate-400 font-mono">
              High context fragmentation: Constant switching between study and dopamine feeds.
            </p>
          </div>

          <!-- AFTER FOCUSAI -->
          <div class="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/40 space-y-3 shadow-glow-neon">
            <div class="flex items-center justify-between font-mono text-xs text-emerald-300 font-bold border-b border-emerald-500/30 pb-2">
              <span>AFTER FOCUSAI (TRAINED)</span>
              <span class="text-[10px] uppercase text-emerald-400 font-bold">Measured Gain</span>
            </div>
            <div class="grid grid-cols-3 gap-2 text-center font-mono">
              <div class="p-2.5 rounded-xl bg-slate-950/80 border border-emerald-500/30">
                <div class="text-[10px] text-slate-400">Avg Focus</div>
                <div class="text-lg font-bold text-emerald-300 mt-0.5">${beforeAfter.after.avgFocusMinutes} min</div>
                <div class="text-[9px] text-emerald-400 font-bold">${beforeAfter.improvement.focusTimeDelta}</div>
              </div>
              <div class="p-2.5 rounded-xl bg-slate-950/80 border border-emerald-500/30">
                <div class="text-[10px] text-slate-400">Switches</div>
                <div class="text-lg font-bold text-emerald-300 mt-0.5">${beforeAfter.after.switchesPerHour}/hr</div>
                <div class="text-[9px] text-emerald-400 font-bold">${beforeAfter.improvement.switchReductionDelta}</div>
              </div>
              <div class="p-2.5 rounded-xl bg-slate-950/80 border border-emerald-500/30">
                <div class="text-[10px] text-slate-400">Consistency</div>
                <div class="text-lg font-bold text-emerald-300 mt-0.5">${beforeAfter.after.focusConsistencyPercent}%</div>
                <div class="text-[9px] text-emerald-400 font-bold">${beforeAfter.improvement.consistencyDelta}</div>
              </div>
            </div>
            <p class="text-[11px] text-slate-300 font-mono">
              Sustained deep stamina: Working memory protected through smart recovery and 7-day flow ladders.
            </p>
          </div>

        </div>
      </div>

      <!-- Priority 4: Intelligent AI Personalized Attention Intervention -->
      <div class="p-6 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-purple-950/30 to-slate-900 border border-cyan-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-glow-cyan">
        <div class="flex items-start space-x-4">
          <div class="w-11 h-11 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 shrink-0">
            <i data-lucide="sparkles" class="w-5 h-5"></i>
          </div>
          <div>
            <div class="flex items-center space-x-2">
              <span class="text-xs font-mono font-bold uppercase text-cyan-400">Zenith AI Attention Intervention</span>
              <span class="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono">Pattern Detected</span>
            </div>
            <p class="text-sm sm:text-base text-slate-100 mt-1 font-medium">
              "Your focus sessions usually drop after <span class="text-cyan-300 font-semibold">18 minutes</span>. Want to try a 2-minute attention reset to boost your stamina?"
            </p>
          </div>
        </div>

        <div class="flex items-center space-x-3 shrink-0">
          <button 
            onclick="window.__focusApp.startBreathingReset()"
            class="px-4 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-1.5"
          >
            <i data-lucide="wind" class="w-4 h-4"></i>
            <span>2-Min Reset</span>
          </button>
          <button 
            onclick="window.__focusApp.navigate('focus')"
            class="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all"
          >
            25m Focus Block
          </button>
        </div>
      </div>

      <!-- Priority 5: Active 7-Day Challenge & Squad Social Accountability -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <!-- Active Challenge -->
        <div class="glass-card p-6 rounded-3xl border border-slate-800 flex items-center justify-between">
          <div class="space-y-1">
            <span class="text-[10px] font-mono uppercase text-cyan-400 font-bold px-2 py-0.5 rounded bg-cyan-500/10">7-Day Flow Ladder</span>
            <h3 class="text-base font-bold text-white">7-Day Deep Focus Challenge</h3>
            <p class="text-xs text-slate-400 font-mono">Day 4 of 7 • Target: 25 min deep focus • +350 XP Total</p>
          </div>
          <button 
            onclick="window.__focusApp.navigate('challenges')"
            class="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shrink-0"
          >
            Continue Day 4
          </button>
        </div>

        <!-- Squad Accountability -->
        <div class="glass-card p-6 rounded-3xl border border-slate-800 flex items-center justify-between">
          <div class="space-y-1">
            <span class="text-[10px] font-mono uppercase text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-500/10">Social Squad Goal</span>
            <h3 class="text-base font-bold text-white">Focus Squad Alpha (4 Members)</h3>
            <p class="text-xs text-slate-400 font-mono">Weekly Progress: 7.2h / 10h (72%) • 6d Streak 🔥</p>
          </div>
          <button 
            onclick="window.__focusApp.navigate('squads')"
            class="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shrink-0"
          >
            Open Squad
          </button>
        </div>

      </div>

      <!-- Priority 6: Weekly Dynamics Chart & XP Gamification History -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Weekly Focus Dynamics Chart -->
        <div class="lg:col-span-2 glass-card p-6 rounded-3xl border border-slate-800 flex flex-col justify-between">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h2 class="text-base font-bold text-white font-sans">Weekly Focus Dynamics</h2>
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
              <div class="text-slate-400">Average Focus</div>
              <div class="text-cyan-300 font-bold text-sm mt-0.5">24 min (+118%)</div>
            </div>
            <div>
              <div class="text-slate-400">Deep Work Total</div>
              <div class="text-white font-bold text-sm mt-0.5">14h 20m</div>
            </div>
            <div>
              <div class="text-slate-400">Peak Focus Time</div>
              <div class="text-emerald-400 font-bold text-sm mt-0.5">9–11 AM (82/100)</div>
            </div>
          </div>
        </div>

        <!-- Right: XP Gamification Card -->
        <div class="glass-card p-6 rounded-3xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-3">
              <h2 class="text-base font-bold text-white">XP & Habit Reinforcement</h2>
              <span class="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">Gamified</span>
            </div>

            <div class="p-4 rounded-2xl bg-slate-950/80 border border-amber-500/20 mb-4 space-y-2">
              <div class="flex items-center justify-between text-xs font-mono">
                <span class="text-white font-bold">${user.level}</span>
                <span class="text-amber-400 font-bold">${user.xp} / ${user.nextLevelXp} XP</span>
              </div>
              <div class="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                <div class="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-500" style="width: ${levelProgress}%"></div>
              </div>
            </div>

            <div class="text-[11px] font-mono text-slate-400 uppercase mb-2">Recent XP Activity</div>
            <div class="space-y-2">
              ${xpHistory.slice(0, 3).map(item => `
                <div class="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between text-xs">
                  <div>
                    <div class="font-medium text-slate-200">${item.title}</div>
                    <div class="text-[10px] text-slate-400 font-mono">${item.time}</div>
                  </div>
                  <span class="font-mono font-bold ${item.xp > 0 ? 'text-amber-400' : 'text-slate-400'}">
                    ${item.xp > 0 ? '+' : ''}${item.xp} XP
                  </span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="mt-4 pt-3 border-t border-slate-800">
            <button 
              onclick="window.__focusApp.navigate('rewards')"
              class="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/30 text-amber-300 text-xs font-mono flex items-center justify-center space-x-1.5"
            >
              <i data-lucide="ticket" class="w-3.5 h-3.5"></i>
              <span>Open Rewards Store →</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  `;
}