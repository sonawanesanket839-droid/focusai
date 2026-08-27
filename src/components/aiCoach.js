// AI Attention Coach "Zenith" Component with Real-Time Simulated Reasoning

export function renderAICoachPage(state) {
  const { chatHistory, user } = state;

  const quickPrompts = [
    "I can't focus today.",
    "I keep checking Instagram.",
    "Give me a 10 minute challenge.",
    "How to stop multitasking?",
    "Why do I switch apps every 2 minutes?",
    "Give me a study sprint routine."
  ];

  return `
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fadeIn">
      
      <!-- Coach Header -->
      <div class="glass-card p-6 rounded-3xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center space-x-4">
          <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-[2px] shadow-glow-cyan">
            <div class="w-full h-full bg-[#0E101A] rounded-[14px] flex items-center justify-center">
              <i data-lucide="bot" class="w-7 h-7 text-cyan-400"></i>
            </div>
          </div>
          <div>
            <div class="flex items-center space-x-2">
              <h1 class="text-xl font-extrabold text-white">Zenith AI Focus Coach</h1>
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">Online</span>
            </div>
            <p class="text-xs text-slate-400 mt-0.5 font-mono">Specialized in Gen-Z dopamine resets, cognitive stamina & deep work flow</p>
          </div>
        </div>

        <div class="text-xs font-mono text-slate-400 bg-slate-950/80 px-3.5 py-2 rounded-xl border border-slate-800">
          <span>Live Focus Score:</span> <span class="text-cyan-400 font-bold">${user.focusScore}/100</span>
        </div>
      </div>

      <!-- Quick Action Prompts Bar -->
      <div class="space-y-2">
        <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400">Quick Coaching Questions:</div>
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
      <div class="glass-card p-4 sm:p-6 rounded-3xl border border-slate-800 min-h-[420px] max-h-[540px] flex flex-col justify-between shadow-2xl">
        
        <!-- Messages Area -->
        <div id="chatMessagesBox" class="overflow-y-auto space-y-4 pr-2 mb-4 scrollbar-thin max-h-[440px]">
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
                  <div class="p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    isCoach 
                      ? 'bg-slate-900/90 text-slate-100 border border-slate-800/90 shadow-sm' 
                      : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-glow-cyan'
                  }">
                    ${msg.text}
                  </div>

                  <!-- Optional Action Chips under coach messages -->
                  ${isCoach && msg.suggestions && msg.suggestions.length > 0 ? `
                    <div class="flex flex-wrap gap-1.5 pt-1">
                      ${msg.suggestions.map(s => `
                        <button 
                          onclick="window.__focusApp.sendCoachPrompt('${s.replace(/'/g, "\\'")}')"
                          class="px-2.5 py-1 rounded-lg bg-slate-950/80 hover:bg-cyan-500/20 text-[11px] text-cyan-300 border border-cyan-500/20 transition-all font-mono"
                        >
                          → ${s}
                        </button>
                      `).join('')}
                    </div>
                  ` : ''}
                </div>

              </div>
            `;
          }).join('')}
        </div>

        <!-- Input Box & Send Button -->
        <form onsubmit="event.preventDefault(); window.__focusApp.handleChatSubmit(this);" class="relative flex items-center pt-3 border-t border-slate-800/80">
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

      </div>

    </div>
  `;
}
