// Landing Page for FocusAI - Premium Dark Futuristic Gen-Z Aesthetic

export function renderLandingPage(state) {
  const { user } = state;

  return `
    <div class="relative overflow-hidden">
      
      <!-- Background Ambient Neon Orbs & Cyber Grid -->
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none -z-10 overflow-hidden">
        <div class="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[120px] animate-pulse-glow"></div>
        <div class="absolute top-[10%] right-[15%] w-[450px] h-[450px] bg-purple-600/15 rounded-full blur-[130px]"></div>
        <div class="absolute top-[40%] left-[45%] w-[350px] h-[350px] bg-emerald-500/10 rounded-full blur-[100px]"></div>
      </div>

      <!-- Hero Section -->
      <section class="pt-16 pb-12 sm:pt-24 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center relative">
        
        <!-- Gen Z Attention Pill -->
        <div class="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-8 shadow-glow-cyan">
          <span class="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
          <span>Next-Gen Attention Training Platform</span>
          <span class="text-slate-500">•</span>
          <span class="text-slate-400">Gen-Z Optimized</span>
        </div>

        <!-- Headline -->
        <h1 class="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.1] mb-6">
          Train Your Focus. <br/>
          <span class="text-gradient-cyan">Don't Just Track Your Screen Time.</span>
        </h1>

        <!-- Subtitle -->
        <p class="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed mb-10">
          FocusAI understands your attention patterns, helps you break the cycle of constant context switching, and trains you to build deeper focus.
        </p>

        <!-- CTAs -->
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <button 
            onclick="window.__focusApp.navigate('dashboard')"
            class="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-bold text-base shadow-glow-cyan hover:shadow-cyan-400/50 hover:scale-[1.02] transition-all flex items-center justify-center space-x-2"
          >
            <span>Start Training</span>
            <i data-lucide="arrow-right" class="w-5 h-5"></i>
          </button>
          
          <button 
            onclick="document.getElementById('attention-intelligence').scrollIntoView({ behavior: 'smooth' })"
            class="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-base transition-all flex items-center justify-center space-x-2"
          >
            <i data-lucide="activity" class="w-5 h-5 text-cyan-400"></i>
            <span>See How It Works</span>
          </button>
        </div>

      </section>

      <!-- Section: Attention Intelligence (Simulated Behavioral Telemetry Card) -->
      <section id="attention-intelligence" class="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative">
        
        <div class="text-center mb-8">
          <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-2">
            <i data-lucide="cpu" class="w-3.5 h-3.5"></i>
            <span>ATTENTION INTELLIGENCE ENGINE</span>
          </div>
          <h2 class="text-2xl sm:text-4xl font-extrabold text-white">
            Real-time Attention Telemetry
          </h2>
          <p class="text-xs sm:text-sm text-slate-400 font-mono mt-1">
            Simulated behavioral telemetry demo • Ready to connect Screen Time APIs
          </p>
        </div>

        <!-- Attention Intelligence Dashboard Card -->
        <div class="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
          
          <!-- Card Header -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
            <div class="flex items-center space-x-3">
              <div class="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 shadow-glow-cyan">
                <i data-lucide="gauge" class="w-6 h-6"></i>
              </div>
              <div>
                <div class="text-xs font-mono text-slate-400">CURRENT ATTENTION SCORE</div>
                <div class="flex items-baseline space-x-2">
                  <span class="text-3xl sm:text-4xl font-extrabold text-cyan-400 font-mono">${user.focusScore}</span>
                  <span class="text-slate-400 font-mono text-sm">/ 100</span>
                  <span class="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold">+5 today</span>
                </div>
              </div>
            </div>

            <!-- Demo Trigger button -->
            <button 
              onclick="window.__focusApp.simulateDistraction()"
              class="px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-mono font-semibold transition-all flex items-center space-x-2 self-start sm:self-center group shadow-sm hover:shadow-rose-500/20"
              title="Test the Smart Distraction Alert and Intervention"
            >
              <span class="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
              <span>Simulate Distraction Spike</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"></i>
            </button>
          </div>

          <!-- App Usage Breakdown & Context Switching Metrics Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 my-6">
            
            <!-- Left: App Usage Visual Progress Bars -->
            <div class="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-4">
              <div class="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>APP TIME DISTRIBUTION</span>
                <span>TODAY (SIMULATED)</span>
              </div>

              <!-- Instagram: 32 min -->
              <div class="space-y-1.5">
                <div class="flex items-center justify-between text-xs font-medium">
                  <span class="flex items-center space-x-2 text-rose-300">
                    <span class="w-2 h-2 rounded-full bg-pink-500"></span>
                    <span>Instagram</span>
                  </span>
                  <span class="font-mono text-slate-300">32 min</span>
                </div>
                <div class="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                  <div class="bg-gradient-to-r from-pink-500 to-rose-500 h-full rounded-full" style="width: 55%"></div>
                </div>
              </div>

              <!-- YouTube: 24 min -->
              <div class="space-y-1.5">
                <div class="flex items-center justify-between text-xs font-medium">
                  <span class="flex items-center space-x-2 text-red-300">
                    <span class="w-2 h-2 rounded-full bg-red-500"></span>
                    <span>YouTube Shorts</span>
                  </span>
                  <span class="font-mono text-slate-300">24 min</span>
                </div>
                <div class="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                  <div class="bg-gradient-to-r from-red-500 to-amber-500 h-full rounded-full" style="width: 42%"></div>
                </div>
              </div>

              <!-- WhatsApp: 18 min -->
              <div class="space-y-1.5">
                <div class="flex items-center justify-between text-xs font-medium">
                  <span class="flex items-center space-x-2 text-emerald-300">
                    <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span>WhatsApp</span>
                  </span>
                  <span class="font-mono text-slate-300">18 min</span>
                </div>
                <div class="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                  <div class="bg-gradient-to-r from-emerald-500 to-teal-500 h-full rounded-full" style="width: 32%"></div>
                </div>
              </div>

              <!-- Study App: 41 min -->
              <div class="space-y-1.5">
                <div class="flex items-center justify-between text-xs font-medium">
                  <span class="flex items-center space-x-2 text-cyan-300 font-semibold">
                    <span class="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <span>Study App & VS Code</span>
                  </span>
                  <span class="font-mono text-cyan-300 font-semibold">41 min</span>
                </div>
                <div class="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                  <div class="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full shadow-glow-cyan" style="width: 72%"></div>
                </div>
              </div>

            </div>

            <!-- Right: Attention Velocity & Context Switch Stats -->
            <div class="grid grid-cols-2 gap-4">
              
              <!-- App Switches: 27 -->
              <div class="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex flex-col justify-between">
                <div>
                  <div class="text-xs font-mono text-slate-400">APP SWITCHES</div>
                  <div class="text-3xl sm:text-4xl font-extrabold text-amber-400 font-mono mt-1">27</div>
                </div>
                <div class="text-[11px] text-amber-300/80 font-mono mt-3">
                  ⚠️ 9 switches / 6m peak velocity
                </div>
              </div>

              <!-- Longest Focus: 11 min -->
              <div class="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex flex-col justify-between">
                <div>
                  <div class="text-xs font-mono text-slate-400">LONGEST FOCUS</div>
                  <div class="text-3xl sm:text-4xl font-extrabold text-indigo-300 font-mono mt-1">11 min</div>
                </div>
                <div class="text-[11px] text-indigo-300/80 font-mono mt-3">
                  Target: 25 min uninterrupted
                </div>
              </div>

              <!-- Total Focus Time -->
              <div class="col-span-2 p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 flex items-center justify-between">
                <div class="flex items-center space-x-3">
                  <i data-lucide="timer" class="w-5 h-5 text-cyan-400"></i>
                  <div>
                    <div class="text-xs font-bold text-white">Daily Focus Goal Progress</div>
                    <div class="text-[11px] text-slate-400 font-mono">1h 42m completed of 2h 00m</div>
                  </div>
                </div>
                <span class="text-xs font-mono font-bold text-cyan-300">85%</span>
              </div>

            </div>

          </div>

          <!-- AI Insight Banner -->
          <div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-purple-950/30 to-slate-900 border border-cyan-500/30 flex items-start space-x-3.5">
            <div class="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 shrink-0">
              <i data-lucide="sparkles" class="w-4 h-4"></i>
            </div>
            <div>
              <div class="text-xs font-mono font-bold uppercase text-cyan-400">AI Attention Analysis</div>
              <p class="text-xs sm:text-sm text-slate-100 mt-0.5 font-medium leading-relaxed">
                "You switch apps frequently during evening hours. Your attention is being fragmented by repeated context switching."
              </p>
            </div>
          </div>

        </div>

      </section>

      <!-- Section: How FocusAI Works (4 Clear Steps) -->
      <section class="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-3xl mx-auto mb-16">
          <span class="text-xs font-mono uppercase text-cyan-400 font-bold tracking-widest px-3 py-1 rounded bg-cyan-500/10 border border-cyan-500/20">The Scientific Loop</span>
          <h2 class="text-3xl sm:text-5xl font-extrabold text-white mt-4 mb-4">
            How FocusAI Works
          </h2>
          <p class="text-slate-300 text-base sm:text-lg">
            A 4-step intelligent attention training architecture designed to rebuild deep cognitive stamina.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <!-- Step 01: Detect -->
          <div class="glass-card glass-card-hover p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-mono font-extrabold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/20">01</span>
                <i data-lucide="radar" class="w-5 h-5 text-cyan-400"></i>
              </div>
              <h3 class="text-lg font-bold text-white mb-2">Detect</h3>
              <p class="text-xs text-slate-300 leading-relaxed">
                AI identifies attention fragmentation and context switching in real-time without invasive surveillance.
              </p>
            </div>
            <div class="mt-6 pt-3 border-t border-slate-800/80 text-[11px] font-mono text-cyan-300/80">
              Velocity & switch burst tracking
            </div>
          </div>

          <!-- Step 02: Understand -->
          <div class="glass-card glass-card-hover p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-mono font-extrabold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded border border-purple-500/20">02</span>
                <i data-lucide="brain" class="w-5 h-5 text-purple-400"></i>
              </div>
              <h3 class="text-lg font-bold text-white mb-2">Understand</h3>
              <p class="text-xs text-slate-300 leading-relaxed">
                FocusAI analyzes patterns, calculates dopamine switching tax, and generates your dynamic daily Focus Score.
              </p>
            </div>
            <div class="mt-6 pt-3 border-t border-slate-800/80 text-[11px] font-mono text-purple-300/80">
              Personalized 0–100 score model
            </div>
          </div>

          <!-- Step 03: Intervene -->
          <div class="glass-card glass-card-hover p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-mono font-extrabold text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded border border-rose-500/20">03</span>
                <i data-lucide="shield-alert" class="w-5 h-5 text-rose-400"></i>
              </div>
              <h3 class="text-lg font-bold text-white mb-2">Intervene</h3>
              <p class="text-xs text-slate-300 leading-relaxed">
                The Smart Intervention Engine recommends the right action at the right moment (60-sec reset, focus rescue, focus mode).
              </p>
            </div>
            <div class="mt-6 pt-3 border-t border-slate-800/80 text-[11px] font-mono text-rose-300/80">
              Active dopamine loop disruption
            </div>
          </div>

          <!-- Step 04: Train -->
          <div class="glass-card glass-card-hover p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-xs font-mono font-extrabold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">04</span>
                <i data-lucide="zap" class="w-5 h-5 text-amber-400"></i>
              </div>
              <h3 class="text-lg font-bold text-white mb-2">Train</h3>
              <p class="text-xs text-slate-300 leading-relaxed">
                Personalized challenges and collaborative squads gradually improve the user's ability to maintain deep focus.
              </p>
            </div>
            <div class="mt-6 pt-3 border-t border-slate-800/80 text-[11px] font-mono text-amber-300/80">
              Micro-drills & squad milestones
            </div>
          </div>

        </div>
      </section>

      <!-- Section: Collaborative Projects (Unique Differentiator) -->
      <section class="py-20 bg-[#0E101A]/70 border-t border-slate-800/80">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <!-- Left Info -->
            <div>
              <span class="text-xs font-mono uppercase text-emerald-400 font-bold tracking-widest px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">Unique Differentiator</span>
              <h2 class="text-3xl sm:text-5xl font-extrabold text-white mt-4 mb-4">
                Focus becomes real when you <span class="text-gradient-neon">build together.</span>
              </h2>
              <p class="text-slate-300 text-base leading-relaxed mb-6">
                Gen Z doesn't want to study alone in isolation with an AI chatbot. FocusAI lets you create real hardware and software projects with your friends, assign tasks, and trigger synchronized deep focus chambers tied directly to sprint deliverables.
              </p>
              
              <div class="space-y-3 mb-8">
                <div class="flex items-center space-x-3 text-xs sm:text-sm text-slate-300">
                  <div class="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">✓</div>
                  <span><strong>Real Squad Projects:</strong> Hardware, AI apps, robotics, and creative design</span>
                </div>
                <div class="flex items-center space-x-3 text-xs sm:text-sm text-slate-300">
                  <div class="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">✓</div>
                  <span><strong>Task-Linked Sessions:</strong> 1-click launch a 25m Focus Session for any specific sprint task</span>
                </div>
                <div class="flex items-center space-x-3 text-xs sm:text-sm text-slate-300">
                  <div class="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">✓</div>
                  <span><strong>Shared Accountability:</strong> Live progress tracking, team avatars, and earned XP</span>
                </div>
              </div>

              <button 
                onclick="window.__focusApp.navigate('projects')"
                class="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-glow-neon transition-all flex items-center space-x-2"
              >
                <i data-lucide="folder-kanban" class="w-4 h-4"></i>
                <span>Explore Collaborative Projects</span>
              </button>
            </div>

            <!-- Right Sample Project Interactive Card ("Smart Dustbin") -->
            <div class="glass-card p-6 sm:p-7 rounded-3xl border border-emerald-500/40 shadow-2xl relative">
              
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-mono px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                  Hardware & AI
                </span>
                <div class="flex items-center space-x-2">
                  <span class="text-xs font-mono text-slate-400">4 members</span>
                  <span class="text-xs font-mono font-bold text-emerald-400">72% complete</span>
                </div>
              </div>

              <h3 class="text-xl font-bold text-white mb-2">Smart Dustbin</h3>
              <p class="text-xs text-slate-300/90 leading-relaxed mb-4">
                Automated waste classification system with IoT sensors and lightweight edge vision.
              </p>

              <!-- Progress Bar -->
              <div class="w-full bg-slate-900 h-2 rounded-full mb-5 overflow-hidden border border-slate-800">
                <div class="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full" style="width: 72%"></div>
              </div>

              <!-- Tasks List -->
              <div class="space-y-2 mb-6">
                <div class="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between text-xs">
                  <span class="line-through text-slate-400">Research</span>
                  <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">Complete</span>
                </div>
                <div class="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between text-xs">
                  <span class="line-through text-slate-400">Circuit Design</span>
                  <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">Complete</span>
                </div>
                <div class="p-2.5 rounded-xl bg-slate-950/60 border border-cyan-500/30 flex items-center justify-between text-xs">
                  <span class="text-white font-medium">Mobile App</span>
                  <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">In Progress</span>
                </div>
                <div class="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between text-xs">
                  <span class="text-slate-400">Testing</span>
                  <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">Not Started</span>
                </div>
              </div>

              <!-- 1-Click Launch Button -->
              <button 
                onclick="window.__focusApp.launchTaskFocusSession('Smart Dustbin', 'Mobile App Development')"
                class="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-glow-cyan transition-all flex items-center justify-center space-x-2"
              >
                <i data-lucide="play" class="w-4 h-4 fill-current"></i>
                <span>Start Focus Session for Task</span>
              </button>

            </div>

          </div>

        </div>
      </section>

      <!-- Final Call to Action -->
      <section class="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="glass-card p-8 sm:p-12 rounded-3xl border border-cyan-500/30 relative overflow-hidden shadow-2xl">
          
          <div class="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl"></div>
          <div class="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>

          <h2 class="text-3xl sm:text-4xl font-extrabold text-white mb-4 relative">
            Ready to Build Unbreakable Focus?
          </h2>
          <p class="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mb-8 relative">
            Join the demo session, test the smart intervention loop, and start your deep work streak.
          </p>

          <button 
            onclick="window.__focusApp.navigate('dashboard')"
            class="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-bold text-base shadow-glow-cyan hover:shadow-cyan-400/60 hover:scale-105 transition-all relative inline-flex items-center space-x-3"
          >
            <span>Enter Focus Dashboard</span>
            <i data-lucide="sparkles" class="w-5 h-5"></i>
          </button>
        </div>
      </section>

      <!-- Footer -->
      <footer class="border-t border-slate-800/80 py-8 px-4 text-center text-xs text-slate-400 font-mono">
        <p>© 2026 FocusAI — AI-Powered Attention Training Platform for Gen Z. Calm Technology + Productivity + AI.</p>
        <p class="mt-1 text-[11px] text-slate-500">Note: All screen-time and app-switching logs in this hackathon version are simulated demo telemetry.</p>
      </footer>

    </div>
  `;
}
