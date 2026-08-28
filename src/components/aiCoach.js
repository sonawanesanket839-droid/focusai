// Dedicated AI Attention Coach "Zenith" Page Component with Contextual Action Cards

export function renderAICoachPage(state) {
  const { chatHistory, user, isCoachTyping } = state;

  const quickPrompts = [
    "I can't focus today",
    "I keep checking Instagram",
    "Give me a 10-minute challenge",
    "Why is my focus score dropping?",
    "Help me with my project",
    "Analyze my focus"
  ];

  return `
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fadeIn">
      
      <!-- Coach Hero Header -->
      <div class="glass-card p-6 rounded-3xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
        <div class="flex items-center space-x-4">
          <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-[2px] shadow-glow-cyan">
            <div class="w-full h-full bg-[#0E101A] rounded-[14px] flex items-center justify-center">
              <i data-lucide="bot" class="w-7 h-7 text-cyan-400"></i>
            </div>
          </div>
          <div>
            <div class="flex items-center space-x-2">
              <h1 class="text-xl font-extrabold text-white font-sans">Zenith AI Focus Coach</h1>
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">Online</span>
            </div>
            <p class="text-xs text-slate-400 mt-0.5 font-mono">Specialized in Gen-Z dopamine resets, cognitive stamina & sprint flow</p>
          </div>
        </div>

        <div class="flex items-center space-x-3 text-xs font-mono">
          <div class="bg-slate-950/80 px-3.5 py-2 rounded-xl border border-slate-800 text-slate-400">
            <span>Focus Score:</span> <span class="text-cyan-400 font-bold">${user.focusScore}/100</span>
          </div>
          <button 
            onclick="window.__focusApp.clearChatHistory()"
            class="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white"
            title="Reset conversation"
          >
            <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
          </button>
        </div>
      </div>

      <!-- Quick Action Prompts Bar -->
      <div class="space-y-2">
        <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400">Suggested Questions:</div>
        <div class="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
          ${quickPrompts.map(prompt => `
            <button 
              onclick="window.__focusApp.sendCoachPrompt('${prompt.replace(/'/g, "\\'")}')"
              class="px-3.5 py-1.5 rounded-full bg-slate-900/80 hover:bg-cyan-500/10 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-200 border border-slate-800 text-xs whitespace-nowrap transition-all flex items-center space-x-1.5 shadow-sm"
            >
              <i data-lucide="sparkles" class="w-3 h-3 text-cyan-400"></i>
              <span>${prompt}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Chat Stream Container -->
      <div class="glass-card p-4 sm:p-6 rounded-3xl border border-slate-800 min-h-[440px] max-h-[560px] flex flex-col justify-between shadow-2xl">
        
        <!-- Messages Area -->
        <div id="chatMessagesBox" class="overflow-y-auto space-y-4 pr-2 mb-4 scrollbar-thin max-h-[420px]">
          ${chatHistory.map(msg => {
            const isCoach = msg.sender === 'coach';

            return `
              <div class="flex items-start space-x-3 ${isCoach ? '' : 'flex-row-reverse space-x-reverse'}">
                
                <!-- Avatar -->
                <div class="w-8 h-8 rounded-full shrink-0 flex items-center justify-center ${
                  isCoach ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40' : 'border border-slate-700 overflow-hidden'
                }">
                  ${isCoach ? `<i data-lucide="bot" class="w-4 h-4"></i>` : `<img src="${user.avatar}" class="w-full h-full object-cover" />`}
                </div>

                <!-- Message Body -->
                <div class="max-w-[82%] sm:max-w-[75%] space-y-2">
                  <div class="p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                    isCoach 
                      ? 'bg-slate-900/90 text-slate-100 border border-slate-800/90 shadow-sm' 
                      : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-glow-cyan'
                  }">
                    ${msg.text}
                  </div>

                  <!-- Challenge Card Preview -->
                  ${isCoach && msg.card ? `
                    <div class="p-3.5 rounded-xl bg-slate-950/90 border border-amber-500/40 space-y-1.5">
                      <div class="flex items-center justify-between text-xs font-mono">
                        <span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">${msg.card.difficulty}</span>
                        <span class="text-slate-400">${msg.card.time}</span>
                      </div>
                      <div class="text-sm font-bold text-white">${msg.card.title}</div>
                      ${msg.card.reward ? `<div class="text-xs text-amber-400 font-mono font-semibold">${msg.card.reward}</div>` : ''}
                    </div>
                  ` : ''}

                  <!-- Embedded Interactive Actions -->
                  ${isCoach && msg.actions && msg.actions.length > 0 ? `
                    <div class="flex flex-wrap gap-2 pt-1">
                      ${msg.actions.map(act => `
                        <button 
                          onclick="window.__focusApp.handleCoachAction('${act.type}', ${JSON.stringify(act).replace(/"/g, '&quot;')})"
                          class="px-3.5 py-2 rounded-xl ${
                            act.primary 
                              ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-glow-cyan' 
                              : 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/30'
                          } text-xs font-mono transition-all flex items-center space-x-1.5"
                        >
                          ${act.icon ? `<i data-lucide="${act.icon}" class="w-3.5 h-3.5"></i>` : ''}
                          <span>${act.label}</span>
                        </button>
                      `).join('')}
                    </div>
                  ` : ''}

                  <!-- Timestamp -->
                  <div class="text-[10px] text-slate-500 font-mono ${isCoach ? 'text-left pl-1' : 'text-right pr-1'}">
                    ${msg.time || 'Just now'}
                  </div>
                </div>

              </div>
            `;
          }).join('')}

          <!-- Typing Indicator -->
          ${isCoachTyping ? `
            <div class="flex items-start space-x-3">
              <div class="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center shrink-0">
                <i data-lucide="bot" class="w-4 h-4"></i>
              </div>
              <div class="px-4 py-3 rounded-2xl bg-slate-900 border border-slate-800 flex items-center space-x-1.5">
                <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style="animation-delay: 0ms"></span>
                <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style="animation-delay: 150ms"></span>
                <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style="animation-delay: 300ms"></span>
              </div>
            </div>
          ` : ''}
        </div>

        <!-- Input Box & Send Button -->
        <div class="pt-3 border-t border-slate-800/80">
          <form onsubmit="event.preventDefault(); window.__focusApp.handleChatSubmit(this);" class="relative flex items-center">
            <input 
              type="text" 
              name="chatInput" 
              placeholder="Ask Zenith about focus, brain fog, study sprints, or phone habits..."
              autocomplete="off"
              class="w-full glass-input px-4 py-3.5 pr-14 rounded-2xl text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
            />
            <button 
              type="submit" 
              class="absolute right-2 p-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all shadow-glow-cyan"
              title="Send Message"
            >
              <i data-lucide="send" class="w-4 h-4"></i>
            </button>
          </form>
          <div class="text-[10px] text-center text-slate-500 font-mono mt-2">
            Demo data • Real device monitoring requires user permission.
          </div>
        </div>

      </div>

    </div>
  `;
}