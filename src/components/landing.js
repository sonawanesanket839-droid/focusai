// Landing Page Component for FocusAI - Attention Training Platform for Gen Z

export function renderLandingPage(state) {
  const { user } = state;
  const { metrics } = user;

  return `
    <div class="relative overflow-hidden">
      
      <!-- Background Ambient Neon Orbs & Cyber Grid -->
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none -z-10 overflow-hidden">
        <div class="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[120px] animate-pulse-glow"></div>
        <div class="absolute top-[10%] right-[15%] w-[450px] h-[450px] bg-purple-600/15 rounded-full blur-[130px]"></div>
      </div>

      <!-- Hero Section -->
      <section class="pt-16 pb-12 sm:pt-24 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center relative">
        
        <!-- Philosophy Pill -->
        <div class="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-8 shadow-glow-cyan">
          <span class="w-2 h-2 rounded-full bg-cyan-400"></span>
          <span>"We don't want you to use your phone less. We want you to focus better."</span>
        </div>

        <!-- Main Headline -->
        <h1 class="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.1] mb-6">
          Train Your Focus. <br/>
          <span class="text-gradient-cyan">Break the Context-Switching Loop.</span>
        </h1>

        <!-- Subtitle -->
        <p class="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed mb-8">
          Gen Z and students don't only suffer from screen time. Frequent switching between study, social media, and messaging fragments your working memory. FocusAI trains your neural stamina with AI-guided focus blocks, 7-day challenges, and squad accountability.
        </p>

        <!-- CTAs -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <button 
            onclick="window.__focusApp.navigate('dashboard')"
            class="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-extrabold text-base shadow-glow-cyan hover:shadow-cyan-400/50 hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
          >
            <span>Start Focus Training</span>
            <i data-lucide="arrow-right" class="w-5 h-5"></i>
          </button>
          
          <button 
            onclick="window.__focusApp.startSIHDemoTour()"
            class="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 font-bold text-base transition-all flex items-center justify-center space-x-2"
          >
            <i data-lucide="play-circle" class="w-5 h-5 text-cyan-400"></i>
            <span>Run 1-Min SIH Live Demo</span>
          </button>
        </div>

        <!-- 8-Step Core Journey Flow Strip -->
        <div class="p-4 rounded-2xl glass-card border border-slate-800 max-w-5xl mx-auto mb-16 text-left">
          <div class="text-[10px] font-mono uppercase text-slate-400 font-bold mb-3 text-center sm:text-left">
            THE FOCUSAI ATTENTION TRAINING LOOP:
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center text-[10px] font-mono">
            <div class="p-2 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300">
              1. Choose Task
            </div>
            <div class="p-2 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-cyan-300">
              2. Start Session
            </div>
            <div class="p-2 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-300">
              3. Detect Switches
            </div>
            <div class="p-2 rounded-xl bg-purple-950/40 border border-purple-500/30 text-purple-300">
              4. AI Intervene
            </div>
            <div class="p-2 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300">
              5. Finish Block
            </div>
            <div class="p-2 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-300">
              6. Earn XP
            </div>
            <div class="p-2 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-cyan-300">
              7. Score Surge
            </div>
            <div class="p-2 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-indigo-300">
              8. Unlock Perks
            </div>
          </div>
        </div>

      </section>

      <!-- Section: Measurable Focus Improvement Metrics -->
      <section class="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        
        <div class="text-center mb-8">
          <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-2">
            <i data-lucide="trending-up" class="w-3.5 h-3.5"></i>
            <span>MEASURABLE COGNITIVE IMPROVEMENT</span>
          </div>
          <h2 class="text-2xl sm:text-4xl font-extrabold text-white">
            Focus Improvement Dashboard
          </h2>
          <p class="text-xs sm:text-sm text-slate-400 font-mono mt-1">
            Tracking stamina recovery, not just total screen time
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div class="glass-card p-6 rounded-3xl border border-slate-800 text-center">
            <div class="text-xs font-mono text-slate-400 uppercase">Avg Uninterrupted Focus</div>
            <div class="text-4xl font-extrabold text-cyan-400 font-mono mt-2">${metrics.avgFocusTimeMinutes} min</div>
            <div class="text-xs font-mono text-emerald-400 mt-1 font-bold">+${metrics.focusImprovementPercent}% vs last week (11m)</div>
            <p class="text-[11px] text-slate-400 mt-3">Prefrontal cortex executive control is strengthening.</p>
          </div>

          <div class="glass-card p-6 rounded-3xl border border-slate-800 text-center">
            <div class="text-xs font-mono text-slate-400 uppercase">Context Switches / Hour</div>
            <div class="text-4xl font-extrabold text-emerald-300 font-mono mt-2">${metrics.switchesPerHour} / hr</div>
            <div class="text-xs font-mono text-emerald-400 mt-1 font-bold">-${metrics.switchReductionPercent}% switch reduction</div>
            <p class="text-[11px] text-slate-400 mt-3">Dopamine seeking impulses drastically lowered.</p>
          </div>

          <div class="glass-card p-6 rounded-3xl border border-slate-800 text-center">
            <div class="text-xs font-mono text-slate-400 uppercase">Focus Consistency Rate</div>
            <div class="text-4xl font-extrabold text-indigo-300 font-mono mt-2">${metrics.focusConsistencyPercent}%</div>
            <div class="text-xs font-mono text-indigo-400 mt-1 font-bold">${metrics.deepSessionsCompleted} Deep Sessions Complete</div>
            <p class="text-[11px] text-slate-400 mt-3">Maintained across 4-day active streak.</p>
          </div>

        </div>

      </section>

      <!-- Section: 7-Day Challenges & Gamification Overview -->
      <section class="py-20 bg-[#0E101A]/70 border-t border-slate-800/80">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div>
              <span class="text-xs font-mono uppercase text-amber-400 font-bold tracking-widest px-3 py-1 rounded bg-amber-500/10 border border-amber-500/20">Gamified Attention</span>
              <h2 class="text-3xl sm:text-5xl font-extrabold text-white mt-4 mb-4 font-sans">
                7-Day Focus Ladders & <span class="text-gradient-cyan">Habit Rewards</span>
              </h2>
              <p class="text-slate-300 text-base leading-relaxed mb-6">
                Gamification designed strictly to reward improvement in focus quality and consistency. Earn XP for completing 25m/45m no-switch sprints, maintaining streaks, and hitting personal bests.
              </p>
              
              <div class="space-y-3 mb-8 text-xs sm:text-sm text-slate-300">
                <div class="flex items-center space-x-3">
                  <div class="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-xs">✓</div>
                  <span><strong>7-Day Deep Focus Challenge:</strong> Progressive ladder from 15m up to 45m</span>
                </div>
                <div class="flex items-center space-x-3">
                  <div class="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-xs">✓</div>
                  <span><strong>Squad Accountability:</strong> 4-person peer squads working toward 10h weekly deep goals</span>
                </div>
                <div class="flex items-center space-x-3">
                  <div class="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-xs">✓</div>
                  <span><strong>Rewards Store:</strong> Redeem Focus XP for prototype learning coupons & audio themes</span>
                </div>
              </div>

              <div class="flex items-center space-x-4">
                <button 
                  onclick="window.__focusApp.navigate('challenges')"
                  class="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-glow-cyan transition-all"
                >
                  Explore Challenges
                </button>
                <button 
                  onclick="window.__focusApp.navigate('rewards')"
                  class="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs transition-all"
                >
                  Rewards Store
                </button>
              </div>
            </div>

            <!-- Right: Interactive Squad Challenge Preview Card -->
            <div class="glass-card p-6 sm:p-8 rounded-3xl border border-emerald-500/40 shadow-2xl relative">
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-mono px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                  Focus Squad Alpha
                </span>
                <span class="text-xs font-mono text-amber-300 font-bold">6d Squad Streak 🔥</span>
              </div>

              <h3 class="text-xl font-bold text-white mb-2">Weekly Goal: 10 Hours Deep Focus</h3>
              <p class="text-xs text-slate-300/90 leading-relaxed mb-4">
                7.2h / 10h completed (72%) • 4 peer members holding each other accountable.
              </p>

              <div class="w-full bg-slate-900 h-2 rounded-full mb-6 overflow-hidden border border-slate-800">
                <div class="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full" style="width: 72%"></div>
              </div>

              <button 
                onclick="window.__focusApp.navigate('squads')"
                class="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-glow-neon transition-all"
              >
                Join or View Squad Hub
              </button>
            </div>

          </div>

        </div>
      </section>

      <!-- Footer -->
      <footer class="border-t border-slate-800/80 py-8 px-4 text-center text-xs text-slate-400 font-mono">
        <p>© 2026 FocusAI — AI-Powered Attention Training Platform for Gen Z & Students (SIH Edition).</p>
        <p class="mt-1 text-[11px] text-slate-500">"We don't want you to use your phone less. We want you to focus better." • Simulated demo telemetry.</p>
      </footer>

    </div>
  `;
}