// Personalized Challenges Page with Interest Filters, Live Interactive Drills, and XP Rewards

export function renderChallengesPage(state, selectedCategory = 'All') {
  const { challenges, completedChallengeIds, activeChallenge } = state;

  const categories = ['All', 'Coding', 'Robotics', 'Design', 'Business', 'Mathematics', 'Puzzles'];

  const filteredChallenges = selectedCategory === 'All' 
    ? challenges 
    : challenges.filter(c => c.category.toLowerCase() === selectedCategory.toLowerCase());

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      <!-- Top Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div class="flex items-center space-x-2">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-white">Attention Training Challenges</h1>
            <span class="text-xs font-mono px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300">
              Interactive Micro-Drills
            </span>
          </div>
          <p class="text-sm text-slate-400 mt-1">Replace passive doomscrolling with 5–10 minute high-focus cognitive workouts.</p>
        </div>

        <div class="flex items-center space-x-2 text-xs font-mono text-slate-400 bg-slate-900/80 px-3.5 py-2 rounded-xl border border-slate-800">
          <span>Completed:</span>
          <span class="text-amber-400 font-bold">${completedChallengeIds.length}/${challenges.length}</span>
          <span class="text-slate-600">|</span>
          <span class="text-cyan-400 font-bold">+${completedChallengeIds.length * 20} XP Earned</span>
        </div>
      </div>

      <!-- Category Filter Tabs (Coding, Robotics, Design, Business, Mathematics, Puzzles) -->
      <div class="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        ${categories.map(cat => {
          const isSelected = (window.__selectedCategory || 'All') === cat;
          return `
            <button 
              onclick="window.__focusApp.setChallengeCategory('${cat}')"
              class="px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 border border-amber-500/50 shadow-sm shadow-amber-500/20'
                  : 'bg-slate-900/60 text-slate-400 border border-slate-800/80 hover:text-slate-200 hover:bg-slate-800/40'
              }"
            >
              ${cat === 'Coding' ? '💻 Coding' :
                cat === 'Robotics' ? '🤖 Robotics' :
                cat === 'Design' ? '🎨 Design' :
                cat === 'Business' ? '📈 Business' :
                cat === 'Mathematics' ? '📐 Mathematics' :
                cat === 'Puzzles' ? '🧩 Puzzles' : '⚡ All Interests'}
            </button>
          `;
        }).join('')}
      </div>

      <!-- Challenges Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${filteredChallenges.map(ch => {
          const isCompleted = completedChallengeIds.includes(ch.id);

          const diffColor = ch.difficulty === 'Easy' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' :
                            ch.difficulty === 'Medium' ? 'text-amber-400 bg-amber-500/10 border-amber-500/30' :
                            'text-rose-400 bg-rose-500/10 border-rose-500/30';

          return `
            <div class="glass-card glass-card-hover p-6 rounded-2xl border border-slate-800 flex flex-col justify-between relative group ${
              isCompleted ? 'border-emerald-500/30 bg-emerald-950/10' : ''
            }">
              
              <div>
                <!-- Top metadata row -->
                <div class="flex items-center justify-between mb-3">
                  <span class="text-[11px] font-mono px-2 py-0.5 rounded ${diffColor} border">
                    ${ch.difficulty}
                  </span>
                  <span class="text-xs font-mono text-slate-400 flex items-center space-x-1">
                    <i data-lucide="clock" class="w-3.5 h-3.5"></i>
                    <span>${ch.timeMinutes} mins</span>
                  </span>
                </div>

                <!-- Title & Description -->
                <h3 class="text-base font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  ${ch.title}
                </h3>
                <p class="text-xs text-slate-400 leading-relaxed line-clamp-3 mb-4">
                  ${ch.description}
                </p>

                ${ch.codeSnippet ? `
                  <div class="bg-[#0A0C14] p-3 rounded-lg border border-slate-800 font-mono text-[11px] text-cyan-300/90 mb-4 overflow-x-auto">
                    <pre><code>${ch.codeSnippet.split('\n').slice(0, 3).join('\n')}...</code></pre>
                  </div>
                ` : ''}
              </div>

              <!-- Bottom Footer: XP and Start Button -->
              <div class="pt-4 border-t border-slate-800/80 flex items-center justify-between mt-2">
                <span class="text-xs font-mono font-bold text-amber-400 flex items-center space-x-1">
                  <i data-lucide="zap" class="w-3.5 h-3.5 fill-current"></i>
                  <span>+${ch.xpReward} XP</span>
                </span>

                ${isCompleted ? `
                  <span class="text-xs font-mono text-emerald-400 flex items-center space-x-1 font-semibold">
                    <i data-lucide="check" class="w-4 h-4"></i>
                    <span>Completed</span>
                  </span>
                ` : `
                  <button 
                    onclick="window.__focusApp.openChallenge('${ch.id}')"
                    class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-sm"
                  >
                    Start Drill
                  </button>
                `}
              </div>

            </div>
          `;
        }).join('')}
      </div>

      <!-- Active Interactive Challenge Modal Runner -->
      ${activeChallenge ? renderChallengeRunnerModal(activeChallenge) : ''}

    </div>
  `;
}

function renderChallengeRunnerModal(ch) {
  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div class="glass-card max-w-xl w-full p-6 sm:p-8 rounded-3xl border border-amber-500/40 shadow-2xl relative">
        
        <!-- Header -->
        <div class="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div>
            <div class="flex items-center space-x-2">
              <span class="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                ${ch.category}
              </span>
              <span class="text-xs font-mono text-slate-400">• ${ch.timeMinutes} mins • +${ch.xpReward} XP</span>
            </div>
            <h3 class="text-lg font-bold text-white mt-1">${ch.title}</h3>
          </div>
          <button 
            onclick="window.__focusApp.closeChallenge()"
            class="p-1 rounded-lg text-slate-400 hover:text-white"
          >
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <!-- Task instructions -->
        <p class="text-xs text-slate-300 mb-4">${ch.description}</p>

        <!-- Code Block if applicable -->
        ${ch.codeSnippet ? `
          <div class="bg-[#07080E] p-4 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300 mb-4 overflow-x-auto">
            <pre><code>${ch.codeSnippet}</code></pre>
          </div>
        ` : ''}

        <!-- Interactive Question & Options -->
        <div class="space-y-2 mb-6">
          <div class="text-xs font-semibold text-slate-300 mb-2">Select the correct solution:</div>
          ${ch.testOptions.map((opt, idx) => `
            <label 
              class="flex items-start space-x-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-amber-500/40 cursor-pointer transition-all text-xs text-slate-200"
            >
              <input 
                type="radio" 
                name="challenge_option" 
                value="${opt.id}" 
                class="mt-0.5 accent-amber-400"
                id="opt_${opt.id}"
              />
              <span>${opt.text}</span>
            </label>
          `).join('')}
        </div>

        <div id="challengeFeedback" class="hidden mb-4 p-3 rounded-xl text-xs font-mono"></div>

        <!-- Actions -->
        <div class="flex items-center justify-end space-x-3">
          <button 
            onclick="window.__focusApp.closeChallenge()"
            class="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
          >
            Cancel
          </button>
          <button 
            onclick="window.__focusApp.submitChallengeAnswer('${ch.id}')"
            class="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-sm"
          >
            Submit & Verify (+${ch.xpReward} XP)
          </button>
        </div>

      </div>
    </div>
  `;
}
