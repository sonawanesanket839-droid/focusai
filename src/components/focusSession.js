// Deep Focus Session Timer Component with Audio Synthesizer, Circular Progress, and XP Rewards

export function renderFocusSessionPage(state) {
  const { timer, projects, user } = state;
  const { secondsLeft, totalSeconds, status, mode, soundtrack, activeProjectTitle, volume, title, subtitle, isRescueMode } = timer;

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const progressPercent = Math.max(0, Math.min(100, ((totalSeconds - secondsLeft) / totalSeconds) * 100));
  const strokeDashoffset = 565 - (565 * progressPercent) / 100;

  return `
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      <!-- Top Header & Context Subtitle -->
      <div class="text-center max-w-xl mx-auto">
        <div class="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full ${
          isRescueMode ? 'bg-rose-500/10 border-rose-500/30 text-rose-300' : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
        } text-xs font-mono mb-3">
          <span class="w-2 h-2 rounded-full ${status === 'running' ? (isRescueMode ? 'bg-rose-400 animate-ping' : 'bg-cyan-400 animate-ping') : 'bg-slate-500'}"></span>
          <span>${isRescueMode ? '⚡ RESCUE SPRINT ACTIVE' : (status === 'running' ? 'Active Focus Chamber' : 'Focus Mode Ready')}</span>
        </div>
        <h1 class="text-3xl sm:text-4xl font-extrabold text-white">${title || 'Deep Focus'}</h1>
        <p class="text-sm sm:text-base text-slate-300 mt-1 font-mono">"${subtitle || 'Stay with one task. No switching.'}"</p>
      </div>

      <!-- Main Focus Timer Chamber Card -->
      <div class="glass-card p-8 sm:p-12 rounded-3xl border ${
        isRescueMode ? 'border-rose-500/40 shadow-glow-pink' : 'border-slate-800 shadow-2xl'
      } relative overflow-hidden flex flex-col items-center justify-center">
        
        <!-- Background radial glow -->
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 ${
          status === 'running' ? (isRescueMode ? 'bg-rose-500/10 animate-pulse-glow' : 'bg-cyan-500/10 animate-pulse-glow') : 'bg-slate-800/10'
        } rounded-full blur-3xl pointer-events-none"></div>

        <!-- Mode Presets (10m Sprint, 15m Rescue, 25m Deep, 50m Flow) -->
        <div class="flex flex-wrap items-center justify-center gap-2 bg-slate-950/80 p-1.5 rounded-2xl border border-slate-800 mb-8 z-10">
          <button 
            onclick="window.__focusApp.setTimerMode(10)"
            class="px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${
              mode === 10 && !isRescueMode ? 'bg-cyan-500 text-slate-950 shadow-glow-cyan' : 'text-slate-400 hover:text-white'
            }"
          >
            10m Sprint
          </button>
          <button 
            onclick="window.__focusApp.setTimerMode(15, 'Focus Rescue', true)"
            class="px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${
              mode === 15 || isRescueMode ? 'bg-rose-500 text-white shadow-glow-pink' : 'text-slate-400 hover:text-white'
            }"
          >
            ⚡ 15m Rescue
          </button>
          <button 
            onclick="window.__focusApp.setTimerMode(25)"
            class="px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${
              mode === 25 && !isRescueMode ? 'bg-cyan-500 text-slate-950 shadow-glow-cyan' : 'text-slate-400 hover:text-white'
            }"
          >
            25m Deep Focus
          </button>
          <button 
            onclick="window.__focusApp.setTimerMode(50)"
            class="px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all ${
              mode === 50 ? 'bg-cyan-500 text-slate-950 shadow-glow-cyan' : 'text-slate-400 hover:text-white'
            }"
          >
            50m Flow
          </button>
        </div>

        <!-- Circular SVG Progress Timer -->
        <div class="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center my-2 z-10">
          
          <svg class="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
            <!-- Background Track -->
            <circle
              cx="100"
              cy="100"
              r="90"
              class="text-slate-800/60"
              stroke-width="8"
              stroke="currentColor"
              fill="transparent"
            />
            <!-- Animated Progress Ring -->
            <circle
              cx="100"
              cy="100"
              r="90"
              class="${isRescueMode ? 'text-rose-400' : 'text-cyan-400'} transition-all duration-1000 ease-linear"
              stroke-width="8"
              stroke-linecap="round"
              stroke="currentColor"
              fill="transparent"
              stroke-dasharray="565"
              stroke-dashoffset="${strokeDashoffset}"
            />
          </svg>

          <!-- Inner Content -->
          <div class="absolute flex flex-col items-center justify-center text-center">
            <span class="text-5xl sm:text-6xl font-extrabold font-mono tracking-tight text-white drop-shadow-md">
              ${formattedTime}
            </span>
            <span class="text-xs font-mono uppercase tracking-widest ${isRescueMode ? 'text-rose-400' : 'text-cyan-400'} mt-2 font-semibold">
              ${status === 'running' ? 'Focusing...' : status === 'paused' ? 'Paused' : status === 'completed' ? 'Done!' : 'Ready'}
            </span>
            ${activeProjectTitle ? `
              <span class="text-[11px] text-slate-400 max-w-[200px] truncate mt-1">
                📌 ${activeProjectTitle}
              </span>
            ` : ''}
          </div>

        </div>

        <!-- Timer Controls (Start / Pause / Resume / End) -->
        <div class="flex items-center space-x-4 mt-8 z-10">
          ${status === 'idle' ? `
            <button 
              onclick="window.__focusApp.startTimer()"
              class="px-8 py-3.5 rounded-2xl ${
                isRescueMode ? 'bg-rose-500 hover:bg-rose-400 text-white shadow-glow-pink' : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-glow-cyan'
              } font-bold text-base transition-all flex items-center space-x-2"
            >
              <i data-lucide="play" class="w-5 h-5 fill-current"></i>
              <span>Start Session</span>
            </button>
          ` : status === 'running' ? `
            <button 
              onclick="window.__focusApp.pauseTimer()"
              class="px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-sm border border-amber-500/30 transition-all flex items-center space-x-2"
            >
              <i data-lucide="pause" class="w-5 h-5"></i>
              <span>Pause</span>
            </button>
            <button 
              onclick="window.__focusApp.completeTimer()"
              class="px-6 py-3.5 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold text-sm border border-emerald-500/40 transition-all flex items-center space-x-2"
            >
              <i data-lucide="check-circle" class="w-5 h-5"></i>
              <span>End Session</span>
            </button>
          ` : status === 'paused' ? `
            <button 
              onclick="window.__focusApp.startTimer()"
              class="px-6 py-3.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-glow-cyan transition-all flex items-center space-x-2"
            >
              <i data-lucide="play" class="w-5 h-5 fill-current"></i>
              <span>Resume</span>
            </button>
            <button 
              onclick="window.__focusApp.resetTimer()"
              class="px-5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm border border-slate-700 transition-all flex items-center space-x-2"
            >
              <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
              <span>Reset</span>
            </button>
          ` : `
            <div class="text-center space-y-3">
              <div class="text-emerald-400 font-bold text-lg font-mono">
                🎉 Focus Session Complete!
              </div>
              <div class="text-xs px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono inline-block">
                +${mode >= 25 ? '25' : mode >= 15 ? '20' : '15'} Focus XP • Focus Score Boosted!
              </div>
              <div>
                <button 
                  onclick="window.__focusApp.setTimerMode(25)"
                  class="px-6 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-glow-cyan"
                >
                  Start Another Session
                </button>
              </div>
            </div>
          `}
        </div>

      </div>

      <!-- Ambient Soundscape Selector & Audio Controls -->
      <div class="glass-card p-6 rounded-2xl border border-slate-800">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h3 class="text-sm font-bold text-white flex items-center space-x-2">
              <i data-lucide="headphones" class="w-4 h-4 text-cyan-400"></i>
              <span>Procedural Neural Soundscapes</span>
            </h3>
            <p class="text-xs text-slate-400">Web Audio synthesis engine for sensory grounding</p>
          </div>

          <!-- Volume Slider -->
          <div class="flex items-center space-x-2">
            <i data-lucide="volume-2" class="w-4 h-4 text-slate-400"></i>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.05"
              value="${volume}" 
              oninput="window.__focusApp.setVolume(parseFloat(this.value))"
              class="w-24 accent-cyan-400 cursor-pointer"
            />
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
          
          <button 
            onclick="window.__focusApp.setSoundtrack('none')"
            class="p-3 rounded-xl border text-xs font-semibold text-center transition-all ${
              soundtrack === 'none'
                ? 'bg-slate-800 text-white border-slate-600'
                : 'bg-slate-950/60 text-slate-400 border-slate-800/80 hover:bg-slate-900'
            }"
          >
            <div class="font-mono">🔇 Mute</div>
            <div class="text-[10px] text-slate-400 mt-0.5">Silent Focus</div>
          </button>

          <button 
            onclick="window.__focusApp.setSoundtrack('binaural')"
            class="p-3 rounded-xl border text-xs font-semibold text-center transition-all ${
              soundtrack === 'binaural'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-glow-cyan'
                : 'bg-slate-950/60 text-slate-400 border-slate-800/80 hover:bg-slate-900'
            }"
          >
            <div class="font-mono text-cyan-300">🧠 40Hz Binaural</div>
            <div class="text-[10px] text-slate-400 mt-0.5">Gamma Focus Beats</div>
          </button>

          <button 
            onclick="window.__focusApp.setSoundtrack('rain')"
            class="p-3 rounded-xl border text-xs font-semibold text-center transition-all ${
              soundtrack === 'rain'
                ? 'bg-blue-500/20 text-blue-300 border-blue-500/50 shadow-glow-cyan'
                : 'bg-slate-950/60 text-slate-400 border-slate-800/80 hover:bg-slate-900'
            }"
          >
            <div class="font-mono text-blue-300">🌧️ Cyber Rain</div>
            <div class="text-[10px] text-slate-400 mt-0.5">Pink Noise Mask</div>
          </button>

          <button 
            onclick="window.__focusApp.setSoundtrack('synth')"
            class="p-3 rounded-xl border text-xs font-semibold text-center transition-all ${
              soundtrack === 'synth'
                ? 'bg-purple-500/20 text-purple-300 border-purple-500/50 shadow-glow-violet'
                : 'bg-slate-950/60 text-slate-400 border-slate-800/80 hover:bg-slate-900'
            }"
          >
            <div class="font-mono text-purple-300">🌌 Synth Drone</div>
            <div class="text-[10px] text-slate-400 mt-0.5">Harmonic Flow</div>
          </button>

        </div>
      </div>

      <!-- Link to Collaborative Project Task -->
      <div class="glass-card p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 class="text-sm font-bold text-white">Attach Session to a Team Project Task</h4>
          <p class="text-xs text-slate-400">Track focus minutes directly toward sprint milestones.</p>
        </div>
        <div class="flex items-center space-x-2">
          <select 
            onchange="window.__focusApp.attachTaskToTimer(this.value)"
            class="glass-input text-xs text-slate-200 px-3 py-2 rounded-xl focus:outline-none"
          >
            <option value="">-- Select project task --</option>
            ${projects.flatMap(p => p.tasks.filter(t => t.status !== 'completed').map(t => `
              <option value="${p.title} - ${t.title}" ${activeProjectTitle && activeProjectTitle.includes(t.title) ? 'selected' : ''}>
                ${p.title}: ${t.title}
              </option>
            `)).join('')}
          </select>
        </div>
      </div>

    </div>
  `;
}
