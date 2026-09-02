// Smart Intervention Modal, 60-Second Breathing Reset Guide, and 20-Min Focus Mode Blocker

export function renderInterventionModals(state) {
  const { intervention, focusMode, user, sihDemoStep } = state;
  const { isOpen, isBreathingModalOpen, breathingTimeLeft, breathCount, breathingPhase, isResetComplete, switchCount, timeWindowMinutes, customMessage } = intervention;

  let content = '';

  // 1. Smart Intervention Alert Panel (Distraction Detected)
  if (isOpen) {
    content += `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
        <div class="glass-card max-w-lg w-full p-6 sm:p-8 rounded-3xl border border-rose-500/50 shadow-2xl relative overflow-hidden text-center">
          
          <div class="absolute -top-20 -right-20 w-48 h-48 bg-rose-500/20 rounded-full blur-3xl"></div>
          <div class="absolute -bottom-20 -left-20 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl"></div>

          <!-- Alert Badge -->
          <div class="w-16 h-16 rounded-2xl bg-rose-500/15 border border-rose-500/40 flex items-center justify-center text-rose-400 mx-auto mb-4 animate-bounce shadow-glow-pink">
            <i data-lucide="shield-alert" class="w-8 h-8"></i>
          </div>

          <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono mb-2">
            <span class="w-2 h-2 rounded-full bg-rose-400"></span>
            <span>ATTENTION ANOMALY DETECTED</span>
          </div>

          <h3 class="text-2xl sm:text-3xl font-extrabold text-white mb-2">⚠️ Attention Break Detected</h3>
          
          <p class="text-xs sm:text-sm text-slate-300 mb-4 font-normal">
            ${customMessage || `<span class="text-rose-400 font-bold font-mono">${switchCount} context switches</span> detected in the last <span class="text-rose-400 font-bold font-mono">${timeWindowMinutes} minutes</span>.`}
          </p>

          <!-- Score Drop Warning Banner -->
          <div class="p-3 rounded-xl bg-slate-950/80 border border-rose-500/30 mb-6 flex items-center justify-center space-x-3 text-xs font-mono">
            <span class="text-slate-400">Focus Score impact:</span>
            <span class="text-rose-400 font-extrabold text-sm line-through">72</span>
            <span class="text-rose-400 font-extrabold text-base">→ ${user.focusScore}/100</span>
            <span class="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px]">-14 penalty</span>
          </div>

          <!-- SIH Demo Step Banner if active -->
          ${sihDemoStep ? `
            <div class="p-3 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-left mb-4 text-xs font-mono flex items-center justify-between">
              <span class="text-cyan-300">🚀 SIH Demo Step 2: Context Switch Intercepted</span>
              <button 
                onclick="window.__focusApp.advanceSIHDemo()"
                class="px-2.5 py-1 rounded bg-cyan-500 text-slate-950 font-bold text-[10px] uppercase"
              >
                Auto-Advance
              </button>
            </div>
          ` : ''}

          <!-- Smart Intervention Actions (3 Primary Options) -->
          <div class="space-y-2.5 mb-5 text-left">
            <div class="text-[11px] font-mono text-slate-400 uppercase">Personalized Attention Interventions:</div>
            
            <!-- Option 1: 60-sec Reset -->
            <button 
              onclick="window.__focusApp.startBreathingReset()"
              class="w-full p-3.5 rounded-xl bg-gradient-to-r from-purple-500/20 to-indigo-500/20 hover:from-purple-500/30 hover:to-indigo-500/30 border border-purple-500/40 text-purple-200 font-bold text-xs uppercase tracking-wider shadow-glow-violet transition-all flex items-center justify-between group"
            >
              <div class="flex items-center space-x-3">
                <i data-lucide="wind" class="w-4 h-4 text-purple-400"></i>
                <div>
                  <div class="text-white text-xs font-bold font-sans">1. 60-sec Attention Reset</div>
                  <div class="text-[10px] text-purple-300/80 font-normal font-mono lowercase">Take 3 slow breaths to calm dopamine craving</div>
                </div>
              </div>
              <span class="text-xs text-purple-300 font-mono group-hover:translate-x-1 transition-transform">→</span>
            </button>

            <!-- Option 2: 15-min Focus Rescue -->
            <button 
              onclick="window.__focusApp.startFocusRescue(15)"
              class="w-full p-3.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 border border-cyan-500/40 text-cyan-200 font-bold text-xs uppercase tracking-wider shadow-glow-cyan transition-all flex items-center justify-between group"
            >
              <div class="flex items-center space-x-3">
                <i data-lucide="zap" class="w-4 h-4 text-cyan-400"></i>
                <div>
                  <div class="text-white text-xs font-bold font-sans">2. 15-min Focus Rescue Sprint</div>
                  <div class="text-[10px] text-cyan-300/80 font-normal font-mono lowercase">Locked into 1 task to rebuild flow baseline</div>
                </div>
              </div>
              <span class="text-xs text-cyan-300 font-mono group-hover:translate-x-1 transition-transform">→</span>
            </button>

            <!-- Option 3: 20-min Focus Shield -->
            <button 
              onclick="window.__focusApp.activateFocusMode(20)"
              class="w-full p-3.5 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 hover:from-emerald-500/30 hover:to-teal-500/30 border border-emerald-500/40 text-emerald-200 font-bold text-xs uppercase tracking-wider shadow-glow-neon transition-all flex items-center justify-between group"
            >
              <div class="flex items-center space-x-3">
                <i data-lucide="shield" class="w-4 h-4 text-emerald-400"></i>
                <div>
                  <div class="text-white text-xs font-bold font-sans">3. 20-min Focus Shield</div>
                  <div class="text-[10px] text-emerald-300/80 font-normal font-mono lowercase">Deflect incoming social loops & notifications</div>
                </div>
              </div>
              <span class="text-xs text-emerald-300 font-mono group-hover:translate-x-1 transition-transform">→</span>
            </button>

          </div>

          <!-- Secondary Dismiss Button -->
          <button 
            onclick="window.__focusApp.dismissIntervention()"
            class="text-xs text-slate-400 hover:text-slate-200 font-mono py-1 transition-colors"
          >
            Continue Anyway (Dismiss penalty)
          </button>

        </div>
      </div>
    `;
  }

  // 2. 60-Second Breathing Reset Interface
  if (isBreathingModalOpen) {
    content += `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg animate-fadeIn">
        <div class="glass-card max-w-md w-full p-8 rounded-3xl border border-cyan-500/50 shadow-2xl relative text-center">
          
          <div class="flex items-center justify-between mb-4">
            <span class="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30">
              ${isResetComplete ? 'RESTORED' : `BREATH ${breathCount} OF 3`}
            </span>
            <button 
              onclick="window.__focusApp.closeBreathingModal()"
              class="text-slate-400 hover:text-white p-1"
            >
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          ${!isResetComplete ? `
            <h3 class="text-2xl sm:text-3xl font-extrabold text-white mb-1">Reset your attention</h3>
            <p class="text-xs sm:text-sm text-cyan-300 font-medium mb-6">"Take 3 slow breaths."</p>

            <!-- Circular Breathing Animation Ring -->
            <div class="relative w-48 h-48 mx-auto flex items-center justify-center my-4">
              <div class="breathing-circle w-36 h-36 rounded-full bg-gradient-to-tr from-cyan-500/30 to-purple-500/30 border-2 border-cyan-400/70 flex items-center justify-center shadow-glow-cyan">
                <div class="w-24 h-24 rounded-full bg-cyan-400/20 blur-sm"></div>
              </div>
              <div class="absolute flex flex-col items-center justify-center text-center">
                <span class="text-4xl font-extrabold font-mono text-white">${breathingTimeLeft}s</span>
                <span class="text-xs font-bold text-cyan-300 font-mono mt-1">${breathingPhase}</span>
              </div>
            </div>

            <p class="text-xs text-slate-400 font-mono mt-6">
              Harmonic synth audio playing • Slows heart rate to restore prefrontal focus
            </p>

            <button 
              onclick="window.__focusApp.completeBreathingReset()"
              class="w-full mt-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-mono"
            >
              Skip ahead & complete reset
            </button>
          ` : `
            <!-- Completion State -->
            <div class="py-4 space-y-4">
              <div class="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-glow-neon animate-bounce">
                <i data-lucide="check" class="w-8 h-8"></i>
              </div>

              <h3 class="text-2xl font-extrabold text-white">Attention reset complete.</h3>
              <p class="text-xs text-slate-300 font-mono">
                Neural baseline re-centered. Focus Score restored to <strong class="text-cyan-400">${user.focusScore}/100</strong> (+14 points restored)!
              </p>

              <div class="flex items-center space-x-3 pt-2">
                <button 
                  onclick="window.__focusApp.closeBreathingModal(); window.__focusApp.navigate('focus'); window.__focusApp.startTimer();"
                  class="flex-1 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-glow-cyan transition-all"
                >
                  Start Deep Focus Session
                </button>
                <button 
                  onclick="window.__focusApp.closeBreathingModal()"
                  class="px-4 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          `}

        </div>
      </div>
    `;
  }

  // 3. 20-Min Focus Mode Blocker (Simulated Notification & Distraction Shield)
  if (focusMode.isActive) {
    const mins = Math.floor(focusMode.secondsLeft / 60);
    const secs = focusMode.secondsLeft % 60;
    const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    content += `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeIn">
        <div class="glass-card max-w-lg w-full p-8 rounded-3xl border border-emerald-500/50 shadow-2xl relative text-center">
          
          <div class="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-4 shadow-glow-neon">
            <i data-lucide="shield-check" class="w-8 h-8"></i>
          </div>

          <span class="text-xs font-mono uppercase px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
            SIMULATED DISTRACTION SHIELD ACTIVE
          </span>

          <h3 class="text-2xl sm:text-3xl font-extrabold text-white mt-3 mb-2">Focus Mode Activated</h3>
          
          <p class="text-sm text-slate-300 mb-6 font-normal">
            "Distractions are paused for the next 20 minutes."
          </p>

          <div class="p-6 rounded-2xl bg-slate-950/80 border border-emerald-500/30 my-4 shadow-inner">
            <div class="text-5xl font-extrabold font-mono text-white tracking-wider">
              ${formatted}
            </div>
            <div class="text-xs font-mono text-emerald-400 mt-2">
              🛡️ Shielding: Instagram, TikTok, YouTube Shorts, Discord, WhatsApp
            </div>
          </div>

          <div class="text-xs font-mono text-slate-400 mb-6">
            ${focusMode.interceptedAttempts} simulated switch attempts deflected
          </div>

          <button 
            onclick="window.__focusApp.exitFocusMode(false)"
            class="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-mono transition-all hover:text-white"
          >
            Exit Focus Mode Early
          </button>

          <p class="text-[10px] text-slate-500 font-mono mt-4">
            Simulated distraction shield for hackathon demo. No system-level locks applied.
          </p>

        </div>
      </div>
    `;
  }

  return content;
}