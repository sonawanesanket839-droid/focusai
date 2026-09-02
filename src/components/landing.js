// Landing Page Component for FocusAI - SIH Attention Training Edition

export function renderLandingPage(state) {
  const { user } = state;
  const { beforeAfter } = user;

  return `
    <div class="relative overflow-hidden">
      
      <!-- Background Ambient Glow & Cyber Grid -->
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

        <!-- Strong Main Headline -->
        <h1 class="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.1] mb-6">
          Don't use your phone less. <br/>
          <span class="text-gradient-cyan">Focus better.</span>
        </h1>

        <!-- Supporting Text -->
        <p class="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed mb-8">
          FocusAI detects context switching, delivers personalized attention interventions, and helps you build stronger deep-focus habits through 7-day challenges, peer squads, and habit rewards.
        </p>

        <!-- Primary & Secondary CTAs -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <button 
            onclick="window.__focusApp.navigate('focus')"
            class="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-extrabold text-base shadow-glow-cyan hover:shadow-cyan-400/50 hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
          >
            <i data-lucide="play" class="w-5 h-5 fill-current"></i>
            <span>Start Focus Session</span>
          </button>
          
          <button 
            onclick="window.__focusApp.startSIHDemoTour()"
            class="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-cyan-500/50 text-cyan-300 font-extrabold text-base shadow-2xl hover:border-cyan-400 transition-all flex items-center justify-center space-x-2.5 group"
          >
            <i data-lucide="play-circle" class="w-5 h-5 text-cyan-400"></i>
            <span>▶ Run SIH Live Demo</span>
          </button>
        </div>

        <!-- 8-Step Core Journey Strip -->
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
              5. Deep Focus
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

      <!-- Section: Why FocusAI is Different (SIH Differentiator Highlight) -->
      <section class="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div class="text-center mb-8">
          <span class="text-xs font-mono uppercase text-cyan-400 font-bold tracking-widest px-3 py-1 rounded bg-cyan-500/10 border border-cyan-500/20">The SIH Differentiator</span>
          <h2 class="text-2xl sm:text-4xl font-extrabold text-white mt-3">Why FocusAI is Different</h2>
          <p class="text-xs sm:text-sm text-slate-400 font-mono mt-1">Comparing traditional screen-time trackers with real-time attention training</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <!-- Traditional Apps -->
          <div class="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
            <div class="flex items-center space-x-3 text-rose-400">
              <i data-lucide="x-circle" class="w-6 h-6"></i>
              <h3 class="text-lg font-bold text-white">Traditional Screen-Time Apps</h3>
            </div>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
              "Tell you how long you used your phone after the day is over. Generates passive guilt without fixing context fragmentation."
            </p>
            <ul class="text-xs text-slate-400 space-y-2 font-mono">
              <li>❌ Only tracks total hours passively</li>
              <li>❌ Ignores rapid switching between tabs</li>
              <li>❌ No real-time recovery when distracted</li>
            </ul>
          </div>

          <!-- FocusAI -->
          <div class="glass-card p-6 sm:p-8 rounded-3xl border border-cyan-500/50 space-y-4 shadow-glow-cyan bg-cyan-950/10">
            <div class="flex items-center space-x-3 text-cyan-400">
              <i data-lucide="check-circle-2" class="w-6 h-6"></i>
              <h3 class="text-lg font-bold text-white">FocusAI Attention Platform</h3>
            </div>
            <p class="text-xs sm:text-sm text-slate-100 leading-relaxed font-sans">
              "Understands how frequently your attention is being fragmented in real time and actively trains sustained deep focus."
            </p>
            <ul class="text-xs text-cyan-300 space-y-2 font-mono">
              <li>✓ Detects context-switch anomalies (e.g. 6 switches in 8m)</li>
              <li>✓ Proactive 60-second attention resets & audio shields</li>
              <li>✓ 7-Day neural stamina ladders & habit rewards</li>
            </ul>
          </div>

        </div>
      </section>

      <!-- Section: Measured Improvement (Before vs After) -->
      <section class="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div class="text-center mb-8">
          <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-2">
            <i data-lucide="trending-up" class="w-3.5 h-3.5"></i>
            <span>MEASURED IMPROVEMENT IN SUSTAINED ATTENTION</span>
          </div>
          <h2 class="text-2xl sm:text-4xl font-extrabold text-white">
            Measured Results: Before vs After FocusAI
          </h2>
          <p class="text-xs sm:text-sm text-slate-400 font-mono mt-1">Prototype simulation telemetry</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          
          <div class="glass-card p-6 rounded-3xl border border-slate-800">
            <div class="text-xs font-mono text-slate-400 uppercase">Uninterrupted Focus</div>
            <div class="text-3xl font-extrabold text-cyan-400 font-mono mt-2">11m → 24 min</div>
            <div class="text-xs font-mono text-emerald-400 mt-1 font-bold">+118% stamina increase</div>
          </div>

          <div class="glass-card p-6 rounded-3xl border border-slate-800">
            <div class="text-xs font-mono text-slate-400 uppercase">Context Switches / Hr</div>
            <div class="text-3xl font-extrabold text-emerald-300 font-mono mt-2">14/hr → 5/hr</div>
            <div class="text-xs font-mono text-emerald-400 mt-1 font-bold">-64% switch reduction</div>
          </div>

          <div class="glass-card p-6 rounded-3xl border border-slate-800">
            <div class="text-xs font-mono text-slate-400 uppercase">Focus Consistency</div>
            <div class="text-3xl font-extrabold text-indigo-300 font-mono mt-2">48% → 81%</div>
            <div class="text-xs font-mono text-indigo-400 mt-1 font-bold">+69% consistency gain</div>
          </div>

        </div>
      </section>

      <!-- Footer -->
      <footer class="border-t border-slate-800/80 py-8 px-4 text-center text-xs text-slate-400 font-mono">
        <p>© 2026 FocusAI — AI-Powered Attention Training Platform for Gen Z & Students (SIH Edition).</p>
        <p class="mt-1 text-[11px] text-slate-500">"Don't use your phone less. Focus better." • Prototype simulation telemetry.</p>
      </footer>

    </div>
  `;
}