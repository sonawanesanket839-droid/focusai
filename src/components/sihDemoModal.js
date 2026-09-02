// Dedicated Interactive SIH Live Demo Tour Component (60–90s Judge Walkthrough)

export function renderSIHDemoModal(state) {
  const { sihDemo, user } = state;
  if (!sihDemo || !sihDemo.isOpen) return '';

  const { currentStep, isAutoPlaying, breathingSecondsLeft, breathingPhase } = sihDemo;

  const steps = [
    { num: 1, label: "1. Focus Start" },
    { num: 2, label: "2. Switch Detection" },
    { num: 3, label: "3. AI Intervene" },
    { num: 4, label: "4. Recovery" },
    { num: 5, label: "5. Complete" },
    { num: 6, label: "6. Challenge" },
    { num: 7, label: "7. Reward" }
  ];

  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-xl animate-fadeIn">
      <div class="glass-card max-w-2xl w-full p-6 sm:p-8 rounded-3xl border border-cyan-500/50 shadow-2xl relative overflow-hidden flex flex-col justify-between max-h-[92vh]">
        
        <!-- Background Radial Ambient Glow -->
        <div class="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-600/15 rounded-full blur-3xl pointer-events-none"></div>

        <!-- Top Header & Controls -->
        <div>
          <div class="flex items-center justify-between pb-3 border-b border-slate-800">
            <div class="flex items-center space-x-2">
              <span class="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold tracking-wider border border-cyan-500/40">
                SIH LIVE DEMONSTRATION TOUR
              </span>
              <span class="text-xs text-slate-400 font-mono hidden sm:inline">• 60-Second Attention Flow</span>
            </div>

            <div class="flex items-center space-x-2">
              <button 
                onclick="window.__focusApp.toggleSIHAutoPlay()"
                class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-[11px] font-mono ${isAutoPlaying ? 'text-cyan-300 border-cyan-500/40' : 'text-slate-400'} flex items-center space-x-1"
                title="Toggle Auto-Step Advance"
              >
                <i data-lucide="${isAutoPlaying ? 'pause' : 'play'}" class="w-3 h-3"></i>
                <span>${isAutoPlaying ? 'Auto-Advancing' : 'Manual'}</span>
              </button>
              <button 
                onclick="window.__focusApp.closeSIHDemoModal()"
                class="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
                title="Close Tour"
              >
                <i data-lucide="x" class="w-5 h-5"></i>
              </button>
            </div>
          </div>

          <!-- Step Progression Progress Tabs -->
          <div class="grid grid-cols-7 gap-1 sm:gap-1.5 py-3">
            ${steps.map(s => `
              <button 
                onclick="window.__focusApp.setSIHDemoStep(${s.num})"
                class="p-1.5 rounded-lg text-center font-mono text-[9px] sm:text-[10px] transition-all truncate ${
                  currentStep === s.num
                    ? 'bg-cyan-500 text-slate-950 font-extrabold shadow-glow-cyan'
                    : currentStep > s.num
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold'
                    : 'bg-slate-950/60 text-slate-500 border border-slate-900'
                }"
              >
                ${s.label}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Step Specific Dynamic Canvas Area -->
        <div class="py-4 flex-grow overflow-y-auto scrollbar-thin my-1">
          
          <!-- STEP 1: Focus Session Start -->
          ${currentStep === 1 ? `
            <div class="text-center space-y-4 animate-fadeIn">
              <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                <span class="w-2 h-2 rounded-full bg-cyan-400"></span>
                <span>STEP 1: INITIATE FOCUSED WORK BLOCK</span>
              </div>

              <div class="p-6 rounded-2xl bg-slate-950/80 border border-cyan-500/30 max-w-md mx-auto space-y-3">
                <div class="text-xs font-mono text-cyan-400 uppercase font-bold">Target Objective</div>
                <h3 class="text-xl font-bold text-white">🎯 Task: Prepare Machine Learning Assignment</h3>
                <div class="text-3xl font-extrabold font-mono text-cyan-300 tracking-wider">19:58</div>
                <p class="text-xs text-slate-400 font-mono">Focus Session: 20 minutes • 40Hz Gamma Audio Active</p>
              </div>

              <p class="text-xs text-slate-300 font-mono max-w-md mx-auto">
                User enters the deep focus chamber. Next, FocusAI continuously monitors simulated context switching.
              </p>

              <button 
                onclick="window.__focusApp.setSIHDemoStep(2)"
                class="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-glow-cyan"
              >
                Next: Trigger Context-Switch Anomaly →
              </button>
            </div>
          ` : ''}

          <!-- STEP 2: Context Switch Detection -->
          ${currentStep === 2 ? `
            <div class="text-center space-y-4 animate-fadeIn">
              <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono">
                <span class="w-2 h-2 rounded-full bg-rose-400"></span>
                <span>STEP 2: TELEMETRY ANOMALY DETECTED</span>
              </div>

              <h3 class="text-xl sm:text-2xl font-extrabold text-white">⚠️ Context Switching Detected</h3>
              <p class="text-xs sm:text-sm text-slate-300 font-mono">
                <span class="text-rose-400 font-bold">6 context switches detected</span> in the last 8 minutes.
              </p>

              <!-- Switching Timeline Graph -->
              <div class="p-4 rounded-2xl bg-slate-950/90 border border-rose-500/30 text-left space-y-2 max-w-lg mx-auto">
                <div class="text-[10px] font-mono text-slate-400 uppercase">Attention Fragmentation Timeline:</div>
                <div class="flex items-center space-x-1.5 overflow-x-auto pb-1 text-[11px] font-mono">
                  <span class="px-2 py-1 rounded bg-slate-800 text-slate-300">Study (3m)</span>
                  <span class="text-rose-400 font-bold">→</span>
                  <span class="px-2 py-1 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40">WhatsApp (1m)</span>
                  <span class="text-rose-400 font-bold">→</span>
                  <span class="px-2 py-1 rounded bg-slate-800 text-slate-300">Study (2m)</span>
                  <span class="text-rose-400 font-bold">→</span>
                  <span class="px-2 py-1 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40">Instagram (2m)</span>
                  <span class="text-rose-400 font-bold">→</span>
                  <span class="px-2 py-1 rounded bg-slate-800 text-slate-300">Study (1m)</span>
                  <span class="text-rose-400 font-bold">→</span>
                  <span class="px-2 py-1 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40">YouTube (1m)</span>
                </div>
                <div class="text-[10px] font-mono text-rose-400 text-right">
                  Working memory fragmented • -14 pts score penalty pending
                </div>
              </div>

              <button 
                onclick="window.__focusApp.setSIHDemoStep(3)"
                class="px-6 py-3 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-glow-pink"
              >
                Next: Deliver AI Attention Intervention →
              </button>
            </div>
          ` : ''}

          <!-- STEP 3: AI Intervention -->
          ${currentStep === 3 ? `
            <div class="text-center space-y-4 animate-fadeIn">
              <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono">
                <i data-lucide="bot" class="w-3.5 h-3.5"></i>
                <span>STEP 3: PERSONALIZED AI ATTENTION INTERVENTION</span>
              </div>

              <div class="p-6 rounded-3xl bg-slate-950/90 border border-purple-500/40 max-w-lg mx-auto text-left space-y-4 shadow-xl">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
                    <i data-lucide="brain" class="w-6 h-6"></i>
                  </div>
                  <div>
                    <h4 class="text-base font-extrabold text-white">🧠 FocusAI Attention Intervention</h4>
                    <span class="text-[10px] font-mono text-purple-300">Zenith AI Focus Coach • Pattern Identified</span>
                  </div>
                </div>

                <p class="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                  "Your attention appears fragmented by high-frequency dopamine switches. Based on your recent switching pattern, we recommend a <strong class="text-cyan-300 font-semibold">60-second attention reset</strong> to re-center your neural baseline."
                </p>

                <div class="flex flex-col sm:flex-row gap-2 pt-2">
                  <button 
                    onclick="window.__focusApp.setSIHDemoStep(4)"
                    class="flex-1 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm flex items-center justify-center space-x-1.5"
                  >
                    <i data-lucide="wind" class="w-4 h-4"></i>
                    <span>Start Attention Reset (60s)</span>
                  </button>
                  <button 
                    onclick="window.__focusApp.setSIHDemoStep(5)"
                    class="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 text-xs font-mono hover:text-white"
                  >
                    Continue Anyway
                  </button>
                </div>
              </div>

              <p class="text-[11px] text-slate-400 font-mono">
                AI acts proactively as an attention shield before doomscrolling solidifies.
              </p>
            </div>
          ` : ''}

          <!-- STEP 4: Attention Recovery Simulation -->
          ${currentStep === 4 ? `
            <div class="text-center space-y-4 animate-fadeIn">
              <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                <i data-lucide="wind" class="w-3.5 h-3.5"></i>
                <span>STEP 4: SENSORY GROUNDING & NERVOUS RESET</span>
              </div>

              <!-- Animated Breathing Circle -->
              <div class="relative w-40 h-40 mx-auto flex items-center justify-center my-2">
                <div class="breathing-circle w-32 h-32 rounded-full bg-gradient-to-tr from-cyan-500/30 to-purple-500/30 border-2 border-cyan-400 flex items-center justify-center shadow-glow-cyan">
                  <div class="w-20 h-20 rounded-full bg-cyan-400/20 blur-sm"></div>
                </div>
                <div class="absolute flex flex-col items-center justify-center text-center">
                  <span class="text-2xl font-extrabold font-mono text-white">${breathingSecondsLeft || '38'}s</span>
                  <span class="text-[10px] font-bold text-cyan-300 font-mono mt-0.5">${breathingPhase || 'Exhale slowly'}</span>
                </div>
              </div>

              <div class="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 max-w-md mx-auto text-xs font-mono text-emerald-300">
                ✓ Attention Reset Complete • Prefrontal cortex baseline restored
              </div>

              <button 
                onclick="window.__focusApp.setSIHDemoStep(5)"
                class="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-glow-cyan"
              >
                Next: Complete Deep Focus Session →
              </button>
            </div>
          ` : ''}

          <!-- STEP 5: Focus Session Completed & Score Surge -->
          ${currentStep === 5 ? `
            <div class="text-center space-y-4 animate-fadeIn">
              <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                <i data-lucide="check-circle" class="w-3.5 h-3.5"></i>
                <span>STEP 5: SESSION COMPLETE & MEASURABLE IMPROVEMENT</span>
              </div>

              <h3 class="text-2xl font-extrabold text-white">🎉 Deep Focus Session Complete</h3>

              <!-- Score & Telemetry Metrics Delta Grid -->
              <div class="grid grid-cols-3 gap-3 max-w-md mx-auto">
                <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-cyan-500/30 text-center">
                  <div class="text-[10px] font-mono text-slate-400 uppercase">Focus Score</div>
                  <div class="text-2xl font-extrabold text-cyan-400 font-mono mt-1">72 → 76</div>
                  <div class="text-[10px] text-emerald-400 font-mono font-bold">+4 pts surge</div>
                </div>

                <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-amber-500/30 text-center">
                  <div class="text-[10px] font-mono text-slate-400 uppercase">Focus XP Earned</div>
                  <div class="text-2xl font-extrabold text-amber-400 font-mono mt-1">+40 XP</div>
                  <div class="text-[10px] text-amber-300 font-mono">Level 3 Progress</div>
                </div>

                <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-emerald-500/30 text-center">
                  <div class="text-[10px] font-mono text-slate-400 uppercase">Context Switches</div>
                  <div class="text-2xl font-extrabold text-emerald-300 font-mono mt-1">6 → 2</div>
                  <div class="text-[10px] text-emerald-400 font-mono font-bold">-66% reduction</div>
                </div>
              </div>

              <button 
                onclick="window.__focusApp.setSIHDemoStep(6)"
                class="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-glow-neon"
              >
                Next: Advance 7-Day Focus Challenge →
              </button>
            </div>
          ` : ''}

          <!-- STEP 6: Challenge Progress -->
          ${currentStep === 6 ? `
            <div class="text-center space-y-4 animate-fadeIn">
              <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                <i data-lucide="zap" class="w-3.5 h-3.5"></i>
                <span>STEP 6: GAMIFIED FLOW LADDER PROGRESSION</span>
              </div>

              <div class="p-6 rounded-3xl bg-slate-950/90 border border-cyan-500/40 max-w-lg mx-auto text-left space-y-4 shadow-xl">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-mono px-2.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    7-Day Deep Focus Challenge
                  </span>
                  <span class="text-xs font-mono text-emerald-400 font-bold">Day 4 / 7 Complete ✓</span>
                </div>

                <h4 class="text-lg font-bold text-white">Day 4: 25-Min Single Task Session Cleared</h4>
                
                <!-- Animated Progress Bar -->
                <div class="space-y-1.5">
                  <div class="flex items-center justify-between text-xs font-mono">
                    <span class="text-slate-400">Ladder Completion</span>
                    <span class="text-cyan-300 font-bold">71% (Advanced from 57%)</span>
                  </div>
                  <div class="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800">
                    <div class="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-700" style="width: 71%"></div>
                  </div>
                </div>

                <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-amber-300 flex items-center justify-between">
                  <span>Reward unlocked for milestone:</span>
                  <span class="font-bold">+60 Bonus XP</span>
                </div>
              </div>

              <button 
                onclick="window.__focusApp.setSIHDemoStep(7)"
                class="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-sm"
              >
                Next: Claim Unlocked Focus Perk →
              </button>
            </div>
          ` : ''}

          <!-- STEP 7: Reward Unlocked & 60s Journey Summary -->
          ${currentStep === 7 ? `
            <div class="text-center space-y-4 animate-fadeIn">
              <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                <i data-lucide="award" class="w-3.5 h-3.5"></i>
                <span>STEP 7: REINFORCING THE HABIT LOOP</span>
              </div>

              <div class="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/40 max-w-lg mx-auto text-left space-y-4 shadow-2xl">
                <div class="flex items-center space-x-3">
                  <div class="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-bold text-xl">
                    🎟️
                  </div>
                  <div>
                    <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                      Demo Reward Unlocked
                    </span>
                    <h4 class="text-lg font-extrabold text-white mt-0.5">₹50 Learning Coupon</h4>
                  </div>
                </div>

                <div class="p-3.5 rounded-2xl bg-slate-900 border border-emerald-500/30 font-mono text-emerald-300 text-sm font-bold flex items-center justify-between">
                  <span>Voucher: FOCUS-LEARN-50X</span>
                  <button 
                    onclick="alert('Demo Voucher Code Copied: FOCUS-LEARN-50X');"
                    class="p-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-xs text-emerald-300"
                  >
                    Copy
                  </button>
                </div>

                <div class="text-[11px] text-slate-400 font-mono leading-relaxed border-t border-slate-800 pt-3">
                  <strong class="text-cyan-300">Complete SIH Demo Flow Summary:</strong><br/>
                  Problem (Switches) → Detection → AI Intervention → Deep Focus → Score Surge (+4) → XP (+40) → Challenge Day 4/7 → Reward Unlocked
                </div>
              </div>

              <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button 
                  onclick="window.__focusApp.navigate('rewards'); window.__focusApp.closeSIHDemoModal();"
                  class="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all"
                >
                  Explore Full Rewards Store
                </button>
                <button 
                  onclick="window.__focusApp.closeSIHDemoModal()"
                  class="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold"
                >
                  Finish Tour & View Dashboard
                </button>
              </div>
            </div>
          ` : ''}

        </div>

        <!-- Footer Navigation Controls -->
        <div class="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
          <button 
            onclick="window.__focusApp.setSIHDemoStep(Math.max(1, currentStep - 1))"
            class="hover:text-white flex items-center space-x-1 ${currentStep === 1 ? 'opacity-30 cursor-not-allowed' : ''}"
            ${currentStep === 1 ? 'disabled' : ''}
          >
            <span>← Previous</span>
          </button>
          
          <span class="text-cyan-400 font-bold">Step ${currentStep} of 7</span>

          <button 
            onclick="window.__focusApp.setSIHDemoStep(Math.min(7, currentStep + 1))"
            class="hover:text-white flex items-center space-x-1 ${currentStep === 7 ? 'opacity-30 cursor-not-allowed' : ''}"
            ${currentStep === 7 ? 'disabled' : ''}
          >
            <span>Next →</span>
          </button>
        </div>

      </div>
    </div>
  `;
}