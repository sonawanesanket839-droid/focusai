// Deep Focus Session Timer Component - Calm, Stable & Distraction-Free Attention Training UI

export function renderFocusSessionPage(state) {
  const { timer, projects, user } = state;
  const { secondsLeft, totalSeconds, status, mode, soundtrack, activeProjectTitle, volume, title, subtitle, isRescueMode } = timer;

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const progressPercent = Math.max(0, Math.min(100, Math.round(((totalSeconds - secondsLeft) / totalSeconds) * 100)));
  const strokeDashoffset = 565 - (565 * progressPercent) / 100;
  const isFinalSeconds = status === 'running' && secondsLeft <= 10 && secondsLeft > 0;

  return `
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      <!-- Top Header & Subtitle (Calm & Distraction-Free) -->
      <div class="text-center max-w-xl mx-auto">
        <div class="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full ${
          isRescueMode ? 'bg-rose-500/10 border border-rose-500/30 text-rose-300' : 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-300'
        } text-xs font-mono mb-3">
          <span class="w-2 h-2 rounded-full ${status === 'running' ? 'bg-emerald-400' : 'bg-slate-500'}"></span>
          <span>${isRescueMode ? 'RESCUE SPRINT' : (status === 'running' ? 'FOCUS CHAMBER ACTIVE' : 'FOCUS CHAMBER READY')}</span>
        </div>
        <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-white uppercase">${title || 'Deep Focus'}</h1>
        <p class="text-sm text-slate-400 mt-1 font-mono">"${subtitle || 'Stay with one task. No switching.'}"</p>
      </div>

      <!-- Main Focus Timer Card (Stable, No Flash, No Pulse Loop) -->
      <div class="glass-card p-8 sm:p-12 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col items-center justify-center">
        
        <!-- Subtle static backdrop gradient (Calm & Non-pulsing) -->
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <!-- Mode Presets (10m Sprint, 15m Rescue, 25m Deep, 50m Flow) -->
        <div class="flex flex-wrap items-center justify-center gap-2 bg-slate-950/80 p-1.5 rounded-2xl border border-slate-800 mb-8 z-10">
          <button 
            onclick="window.__focusApp.setTimerMode(10)"
            class="px-4 py-1.5 rounded-xl text-xs font-mono font-semibold transition-colors ${
              mode === 10 && !isRescueMode ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }"
          >
            10m Sprint
          </button>
          <button 
            onclick="window.__focusApp.setTimerMode(15, 'Focus Rescue', true)"
            class="px-4 py-1.5 rounded-xl text-xs font-mono font-semibold transition-colors ${
              mode === 15 || isRescueMode ? 'bg-rose-500 text-white font-bold' : 'text-slate-400 hover:text-white'
            }"
          >
            15m Rescue
          </button>
          <button 
            onclick="window.__focusApp.setTimerMode(25)"
            class="px-4 py-1.5 rounded-xl text-xs font-mono font-semibold transition-colors ${
              mode === 25 && !isRescueMode ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }"
          >
            25m Deep Focus
          </button>
          <button 
            onclick="window.__focusApp.setTimerMode(50)"
            class="px-4 py-1.5 rounded-xl text-xs font-mono font-semibold transition-colors ${
              mode === 50 ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
            }"
          >
            50m Flow
          </button>
        </div>

        <!-- Circular Smooth Progress Ring & Steady Digits -->
        <div class="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center my-2 z-10">
          
          <svg class="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
            <!-- Background Static Track -->
            <circle
              cx="100"
              cy="100"
              r="90"
              class="text-slate-800/80"
              stroke-width="6"
              stroke="currentColor"
              fill="transparent"
            />
            <!-- Smooth Progress Ring -->
            <circle
              cx="100"
              cy="100"
              r="90"
              class="${isRescueMode ? 'text-rose-400' : isFinalSeconds ? 'text-amber-400' : 'text-cyan-400'} transition-all duration-1000 ease-linear"
              stroke-width="6"
              stroke-linecap="round"
              stroke="currentColor"
              fill="transparent"
              stroke-dasharray="565"
              stroke-dashoffset="${strokeDashoffset}"
            />
          </svg>

          <!-- Inner Stable Content (No Blinking, No Rapid Shake) -->
          <div class="absolute flex flex-col items-center justify-center text-center">
            
            <!-- Large Stable Digits -->
            <span class="text-5xl sm:text-6xl font-extrabold font-mono tracking-tight ${
              isFinalSeconds ? 'text-amber-300' : 'text-white'
            } transition-colors duration-300">
              ${formattedTime}
            </span>
            
            <!-- Subtle Progress Line & Percentage -->
            <div class="flex items-center space-x-2 my-2 w-32 justify-center">
              <div class="h-[1px] bg-slate-700 flex-grow"></div>
              <span class="text-[11px] font-mono text-cyan-300/90 font-medium whitespace-nowrap">
                ${progressPercent}% focused
              </span>
              <div class="h-[1px] bg-slate-700 flex-grow"></div>
            </div>

            <!-- Steady Status Label -->
            <span class="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-semibold">
              ${status === 'running' ? 'Deep Focus' : status === 'paused' ? 'Paused' : status === 'completed' ? 'Session Complete' : 'Ready'}
            </span>

            ${activeProjectTitle ? `
              <span class="text-[11px] text-cyan-400/80 max-w-[180px] truncate mt-1 font-mono">
                📌 ${activeProjectTitle}
              </span>
            ` : ''}
          </div>

        </div>

        <!-- Completely Stable Control Buttons (No Blinking or Pulsing) -->
        <div class="flex items-center space-x-4 mt-8 z-10">
          ${status === 'idle' ? `
            <button 
              onclick="window.__focusApp.startTimer()"
              class="px-8 py-3.5 rounded-2xl ${
                isRescueMode ? 'bg-rose-500 hover:bg-rose-400 text-white' : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold'
              } text-sm uppercase tracking-wider transition-colors flex items-center space-x-2 shadow-lg shadow-cyan-500/10"
            >
              <i data-lucide="play" class="w-4 h-4 fill-current"></i>
              <span>Start Focus</span>
            </button>
          ` : status === 'running' ? `
            <button 
              onclick="window.__focusApp.pauseTimer()"
              class="px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-sm border border-amber-500/30 transition-colors flex items-center space-x-2"
            >
              <i data-lucide="pause" class="w-4 h-4"></i>
              <span>Pause</span>
            </button>
            <button 
              onclick="window.__focusApp.completeTimer()"
              class="px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-sm border border-emerald-500/30 transition-colors flex items-center space-x-2"
            >
              <i data-lucide="check-circle" class="w-4 h-4"></i>
              <span>End Session</span>
            </button>
          ` : status === 'paused' ? `
            <button 
              onclick="window.__focusApp.startTimer()"
              class="px-6 py-3.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-colors flex items-center space-x-2"
            >
              <i data-lucide="play" class="w-4 h-4 fill-current"></i>
              <span>Resume</span>
            </button>
            <button 
              onclick="window.__focusApp.resetTimer()"
              class="px-5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm border border-slate-700 transition-colors flex items-center space-x-2"
            >
              <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
              <span>Reset</span>
            </button>
          ` : `
            <div class="text-center space-y-3">
              <div class="text-emerald-400 font-bold text-lg font-mono">
                🎉 Focus Session Complete!
              </div>
              <div class="text-xs px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 font-mono inline-block">
                +${mode >= 25 ? '25' : mode >= 15 ? '20' : '15'} Focus XP • Focus Score Boosted!
              </div>
              <div>
                <button 
                  onclick="window.__focusApp.setTimerMode(25)"
                  class="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-colors"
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
            <p class="text-xs text-slate-400">Calm Web Audio synthesis engine for sensory grounding</p>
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
            class="p-3 rounded-xl border text-xs font-semibold text-center transition-colors ${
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
            class="p-3 rounded-xl border text-xs font-semibold text-center transition-colors ${
              soundtrack === 'binaural'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                : 'bg-slate-950/60 text-slate-400 border-slate-800/80 hover:bg-slate-900'
            }"
          >
            <div class="font-mono text-cyan-300">🧠 40Hz Binaural</div>
            <div class="text-[10px] text-slate-400 mt-0.5">Gamma Focus Beats</div>
          </button>

          <button 
            onclick="window.__focusApp.setSoundtrack('rain')"
            class="p-3 rounded-xl border text-xs font-semibold text-center transition-colors ${
              soundtrack === 'rain'
                ? 'bg-blue-500/20 text-blue-300 border-blue-500/50'
                : 'bg-slate-950/60 text-slate-400 border-slate-800/80 hover:bg-slate-900'
            }"
          >
            <div class="font-mono text-blue-300">🌧️ Cyber Rain</div>
            <div class="text-[10px] text-slate-400 mt-0.5">Pink Noise Mask</div>
          </button>

          <button 
            onclick="window.__focusApp.setSoundtrack('synth')"
            class="p-3 rounded-xl border text-xs font-semibold text-center transition-colors ${
              soundtrack === 'synth'
                ? 'bg-purple-500/20 text-purple-300 border-purple-500/50'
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