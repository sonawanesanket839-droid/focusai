// Floating AI Coach Zenith Component with Context-Aware Interactive Engine & Action Cards

export function renderFloatingCoach(state) {
  const { isFloatingChatOpen, isCoachTyping, chatHistory, user, timer } = state;
  const isTimerRunning = timer.status === 'running';

  const minutes = Math.floor(timer.secondsLeft / 60);
  const seconds = timer.secondsLeft % 60;
  const timerDisplay = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const quickActionChips = [
    { label: '⚡ Focus Rescue', query: "I can't focus today" },
    { label: '📊 Analyze My Focus', query: "Analyze my focus" },
    { label: '🎯 Start Challenge', query: "Give me a 10-minute challenge" },
    { label: '📁 Project Help', query: "Help me with my project" }
  ];

  const suggestedPrompts = [
    "I can't focus today",
    "I keep checking Instagram",
    "Give me a 10-minute challenge",
    "Why is my focus score dropping?",
    "Help me with my project"
  ];

  return `
    <!-- Floating AI Coach Container -->
    <div class="fixed bottom-5 right-5 z-50 flex flex-col items-end pointer-events-auto">
      
      <!-- Expanded Floating Chat Panel -->
      ${isFloatingChatOpen ? `
        <div class="glass-card w-[360px] sm:w-[420px] h-[580px] max-h-[85vh] rounded-3xl border border-cyan-500/40 shadow-2xl flex flex-col justify-between overflow-hidden mb-3 animate-fadeIn">
          
          <!-- Panel Header -->
          <div class="p-4 bg-slate-950/80 border-b border-slate-800/80 flex items-center justify-between">
            <div class="flex items-center space-x-3">
              <!-- Holographic Avatar -->
              <div class="relative">
                <div class="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-[1.5px] shadow-glow-cyan">
                  <div class="w-full h-full bg-[#0E101A] rounded-[14px] flex items-center justify-center">
                    <i data-lucide="bot" class="w-5 h-5 text-cyan-400"></i>
                  </div>
                </div>
                <span class="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#090A0F] animate-pulse"></span>
              </div>

              <div>
                <div class="flex items-center space-x-1.5">
                  <h3 class="text-sm font-extrabold text-white font-sans">Zenith</h3>
                  <span class="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono">AI Coach</span>
                </div>
                <div class="flex items-center space-x-1.5 text-[11px] text-slate-400 font-mono">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>Online • Ready to help</span>
                </div>
              </div>
            </div>

            <!-- Header Controls (Clear & Minimize) -->
            <div class="flex items-center space-x-1">
              <button 
                onclick="window.__focusApp.clearChatHistory()"
                title="Reset conversation"
                class="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors"
              >
                <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
              </button>
              <button 
                onclick="window.__focusApp.toggleFloatingChat(false)"
                title="Minimize Zenith"
                class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
              >
                <i data-lucide="chevron-down" class="w-5 h-5"></i>
              </button>
            </div>
          </div>

          <!-- Quick Action Chips Bar -->
          <div class="px-3 py-2 bg-slate-900/60 border-b border-slate-800/60 flex items-center space-x-1.5 overflow-x-auto scrollbar-none">
            ${quickActionChips.map(chip => `
              <button 
                onclick="window.__focusApp.sendCoachPrompt('${chip.query.replace(/'/g, "\\'")}')"
                class="px-2.5 py-1 rounded-full bg-slate-950/80 hover:bg-cyan-500/20 text-[10px] font-mono text-cyan-300 border border-cyan-500/30 whitespace-nowrap transition-all flex items-center space-x-1 hover:border-cyan-400"
              >
                <span>${chip.label}</span>
              </button>
            `).join('')}
          </div>

          <!-- Chat Messages Scroll Area -->
          <div id="floatingChatMessagesBox" class="flex-grow p-4 overflow-y-auto space-y-3.5 scrollbar-thin text-xs">
            
            ${chatHistory.map(msg => {
              const isCoach = msg.sender === 'coach';

              return `
                <div class="flex items-start space-x-2.5 ${isCoach ? '' : 'flex-row-reverse space-x-reverse'}">
                  
                  <!-- Avatar icon -->
                  <div class="w-7 h-7 rounded-full shrink-0 flex items-center justify-center ${
                    isCoach ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'border border-slate-700 overflow-hidden'
                  }">
                    ${isCoach ? `<i data-lucide="bot" class="w-3.5 h-3.5"></i>` : `<img src="${user.avatar}" class="w-full h-full object-cover" />`}
                  </div>

                  <!-- Message Container -->
                  <div class="max-w-[84%] space-y-2">
                    
                    <!-- Text Bubble -->
                    <div class="p-3.5 rounded-2xl leading-relaxed whitespace-pre-line ${
                      isCoach 
                        ? 'bg-slate-900/90 text-slate-100 border border-slate-800 shadow-sm' 
                        : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-glow-cyan'
                    }">
                      ${msg.text}
                    </div>

                    <!-- Embedded Challenge/Task Card Preview if attached -->
                    ${isCoach && msg.card ? `
                      <div class="p-3 rounded-xl bg-slate-950/90 border border-amber-500/40 space-y-1.5 shadow-sm">
                        <div class="flex items-center justify-between text-[10px] font-mono">
                          <span class="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">${msg.card.difficulty || 'Challenge'}</span>
                          <span class="text-slate-400">${msg.card.time || '10 min'}</span>
                        </div>
                        <div class="text-xs font-bold text-white">${msg.card.title}</div>
                        ${msg.card.reward ? `<div class="text-[10px] text-amber-400 font-mono font-semibold">${msg.card.reward}</div>` : ''}
                      </div>
                    ` : ''}

                    <!-- Interactive Action Buttons inside Message -->
                    ${isCoach && msg.actions && msg.actions.length > 0 ? `
                      <div class="flex flex-wrap gap-1.5 pt-0.5">
                        ${msg.actions.map(act => `
                          <button 
                            onclick="window.__focusApp.handleCoachAction('${act.type}', ${JSON.stringify(act).replace(/"/g, '&quot;')})"
                            class="px-3 py-1.5 rounded-xl ${
                              act.primary 
                                ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-glow-cyan' 
                                : 'bg-slate-800/90 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30'
                            } text-[11px] font-mono transition-all flex items-center space-x-1.5"
                          >
                            ${act.icon ? `<i data-lucide="${act.icon}" class="w-3 h-3"></i>` : ''}
                            <span>${act.label}</span>
                          </button>
                        `).join('')}
                      </div>
                    ` : ''}

                    <!-- Timestamp -->
                    <div class="text-[9px] text-slate-500 font-mono ${isCoach ? 'text-left pl-1' : 'text-right pr-1'}">
                      ${msg.time || 'Just now'}
                    </div>

                  </div>
                </div>
              `;
            }).join('')}

            <!-- Typing Indicator -->
            ${isCoachTyping ? `
              <div class="flex items-start space-x-2.5">
                <div class="w-7 h-7 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 flex items-center justify-center shrink-0">
                  <i data-lucide="bot" class="w-3.5 h-3.5"></i>
                </div>
                <div class="px-4 py-3 rounded-2xl bg-slate-900 border border-slate-800 flex items-center space-x-1.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style="animation-delay: 0ms"></span>
                  <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style="animation-delay: 150ms"></span>
                  <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style="animation-delay: 300ms"></span>
                </div>
              </div>
            ` : ''}

          </div>

          <!-- Suggested Quick Prompt Chips -->
          <div class="px-3 pt-2 pb-1 bg-slate-950/60 border-t border-slate-800/60 overflow-x-auto scrollbar-none flex items-center space-x-1.5">
            ${suggestedPrompts.slice(0, 3).map(prompt => `
              <button 
                onclick="window.__focusApp.sendCoachPrompt('${prompt.replace(/'/g, "\\'")}')"
                class="px-2.5 py-1 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-[10px] text-slate-300 hover:text-cyan-200 border border-slate-800 whitespace-nowrap transition-colors"
              >
                ${prompt}
              </button>
            `).join('')}
          </div>

          <!-- Input Box & Footer Disclaimer -->
          <div class="p-3 bg-slate-950/90 border-t border-slate-800">
            <form onsubmit="event.preventDefault(); window.__focusApp.handleFloatingChatSubmit(this);" class="relative flex items-center">
              <input 
                type="text" 
                name="chatInput" 
                placeholder="Ask Zenith about focus, dopamine, or project tasks..."
                autocomplete="off"
                class="w-full glass-input px-3.5 py-2.5 pr-11 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
              />
              <button 
                type="submit" 
                class="absolute right-1.5 p-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all shadow-glow-cyan"
                title="Send"
              >
                <i data-lucide="send" class="w-3.5 h-3.5"></i>
              </button>
            </form>
            <div class="text-[9px] text-center text-slate-500 font-mono mt-1.5">
              Demo data • Real device monitoring requires user permission.
            </div>
          </div>

        </div>
      ` : ''}

      <!-- Floating Trigger Button -->
      <button 
        onclick="window.__focusApp.toggleFloatingChat()"
        class="group relative flex items-center space-x-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#121422] to-[#1A1D30] hover:from-[#171A2E] hover:to-[#222742] border border-cyan-500/40 text-white shadow-2xl shadow-cyan-500/20 hover:border-cyan-400 hover:scale-105 transition-all duration-300 cursor-pointer"
        title="Open Zenith AI Focus Coach"
      >
        <!-- Glowing Avatar Icon -->
        <div class="relative">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-[1px] shadow-glow-cyan group-hover:scale-105 transition-transform">
            <div class="w-full h-full bg-[#0E101A] rounded-[11px] flex items-center justify-center">
              <i data-lucide="bot" class="w-5 h-5 text-cyan-400"></i>
            </div>
          </div>
          <span class="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ${
            isTimerRunning ? 'bg-rose-400 animate-ping' : 'bg-emerald-400 animate-pulse'
          } border-2 border-[#090A0F]"></span>
        </div>

        <!-- Text Details -->
        <div class="text-left">
          <div class="flex items-center space-x-1.5">
            <span class="text-xs font-extrabold text-white">Zenith</span>
            <span class="text-[9px] uppercase font-bold px-1.5 py-0.2 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono">Coach</span>
          </div>
          <p class="text-[10px] text-cyan-300/80 font-mono">
            ${isTimerRunning ? `⚡ Focus: ${timerDisplay}` : 'Online • Ready to help'}
          </p>
        </div>

        <!-- Pop Icon -->
        <div class="w-6 h-6 rounded-lg bg-slate-900/80 flex items-center justify-center text-slate-400 group-hover:text-cyan-300 transition-colors">
          <i data-lucide="${isFloatingChatOpen ? 'x' : 'message-square'}" class="w-3.5 h-3.5"></i>
        </div>
      </button>

    </div>
  `;
}