// Focus & Attention Challenges Hub Component - 7-Day Ladders & Optional Skill Missions

export function renderChallengesPage(state, activeTab = 'focus') {
  const { focusChallenges, skillMissions, user } = state;
  const currentTab = window.__challengeTab || 'focus';

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      <!-- Top Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div class="flex items-center space-x-2">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-white">Focus & Attention Challenges</h1>
            <span class="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
              Gamified Flow Ladders
            </span>
          </div>
          <p class="text-sm text-slate-400 mt-1">
            "We don't want you to use your phone less. We want you to focus better." Train your neural attention stamina through progressive single-task ladders.
          </p>
        </div>

        <div class="flex items-center space-x-3 text-xs font-mono bg-slate-900/80 px-4 py-2.5 rounded-2xl border border-slate-800 shrink-0">
          <div>
            <div class="text-[10px] text-slate-400 uppercase">Focus XP Balance</div>
            <div class="text-amber-400 font-extrabold text-sm flex items-center space-x-1">
              <i data-lucide="zap" class="w-3.5 h-3.5 fill-current"></i>
              <span>${user.xp} XP</span>
            </div>
          </div>
          <span class="text-slate-700">|</span>
          <button 
            onclick="window.__focusApp.navigate('rewards')"
            class="text-cyan-400 hover:text-cyan-300 font-semibold"
          >
            Open Rewards →
          </button>
        </div>
      </div>

      <!-- Main Navigation Tabs: ⚡ Focus Challenges vs 🎯 Optional Skill Missions -->
      <div class="flex items-center space-x-3 border-b border-slate-800 pb-3">
        <button 
          onclick="window.__focusApp.setChallengeTab('focus')"
          class="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all ${
            currentTab === 'focus'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-glow-cyan'
              : 'bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800/80'
          }"
        >
          <i data-lucide="zap" class="w-4 h-4 text-cyan-400"></i>
          <span>Attention & Focus Challenges (Primary)</span>
        </button>

        <button 
          onclick="window.__focusApp.setChallengeTab('skills')"
          class="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all ${
            currentTab === 'skills'
              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/50 shadow-glow-violet'
              : 'bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800/80'
          }"
        >
          <i data-lucide="compass" class="w-4 h-4 text-purple-400"></i>
          <span>Optional Skill Focus Missions</span>
        </button>
      </div>

      <!-- Tab Content 1: Primary Focus & Attention Challenges -->
      ${currentTab === 'focus' ? `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${focusChallenges.map(ch => {
            const is7Day = ch.id === 'fc1';
            const diffColor = ch.difficulty === 'Easy' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' :
                              ch.difficulty === 'Medium' ? 'text-amber-400 bg-amber-500/10 border-amber-500/30' :
                              'text-rose-400 bg-rose-500/10 border-rose-500/30';

            return `
              <div class="glass-card glass-card-hover p-6 rounded-3xl border border-slate-800 flex flex-col justify-between relative group ${
                ch.completed ? 'border-emerald-500/30 bg-emerald-950/10' : ''
              }">
                
                <div>
                  <!-- Top Row -->
                  <div class="flex items-center justify-between mb-3">
                    <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full ${diffColor} border">
                      ${ch.difficulty} • ${ch.category}
                    </span>
                    <span class="text-xs font-mono text-slate-400">
                      ${ch.timeRemaining}
                    </span>
                  </div>

                  <!-- Title & Description -->
                  <h3 class="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    ${ch.title}
                  </h3>
                  <p class="text-xs text-slate-300 leading-relaxed mb-4">
                    ${ch.description}
                  </p>

                  <!-- 7-Day Step Progression Tracker if 7-day challenge -->
                  ${is7Day && ch.days ? `
                    <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 mb-4 space-y-2">
                      <div class="flex items-center justify-between text-[11px] font-mono">
                        <span class="text-slate-400">LADDER PROGRESS</span>
                        <span class="text-cyan-300 font-bold">${ch.progress}% Complete</span>
                      </div>
                      
                      <div class="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                        <div class="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full" style="width: ${ch.progress}%"></div>
                      </div>

                      <div class="grid grid-cols-7 gap-1 pt-1.5 text-center text-[10px] font-mono">
                        ${ch.days.map(d => `
                          <div class="p-1 rounded ${
                            d.done ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' :
                            d.active ? 'bg-cyan-500/30 text-white font-bold border border-cyan-400' :
                            'bg-slate-900 text-slate-500'
                          }" title="Day ${d.day}: ${d.target}">
                            D${d.day}
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  ` : ''}
                </div>

                <!-- Footer: XP Reward & Start/Continue Button -->
                <div class="pt-4 border-t border-slate-800/80 flex items-center justify-between mt-2">
                  <div class="font-mono text-xs text-amber-400 font-bold flex items-center space-x-1">
                    <i data-lucide="zap" class="w-3.5 h-3.5 fill-current"></i>
                    <span>+${ch.xpReward} XP</span>
                  </div>

                  <button 
                    onclick="window.__focusApp.startFocusChallenge('${ch.id}')"
                    class="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-sm flex items-center space-x-1.5"
                  >
                    <i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i>
                    <span>${is7Day ? 'Start Day 4 Sprint' : 'Start Challenge'}</span>
                  </button>
                </div>

              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <!-- Tab Content 2: Optional Skill Focus Missions -->
        <div class="space-y-4">
          <div class="p-4 rounded-2xl bg-purple-950/20 border border-purple-500/30 text-xs text-slate-300">
            <strong class="text-purple-300 font-mono">Self-Chosen Skill Focus Missions:</strong> FocusAI is not a course repository—you choose whatever topic you want to master (Python, UI/UX, Robotics, Chess), while FocusAI provides the neural focus guardrails and sprint pacing.
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${skillMissions.map(sm => `
              <div class="glass-card glass-card-hover p-6 rounded-3xl border border-slate-800 flex flex-col justify-between relative group">
                
                <div>
                  <div class="flex items-center justify-between mb-3">
                    <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30">
                      ${sm.topic}
                    </span>
                    <span class="text-xs font-mono text-slate-400">
                      ${sm.completedSprints}/${sm.sprintsCount} Sprints Done
                    </span>
                  </div>

                  <h3 class="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    ${sm.title}
                  </h3>
                  <p class="text-xs text-slate-300 leading-relaxed mb-4">
                    ${sm.description}
                  </p>

                  <div class="w-full bg-slate-900 h-2 rounded-full mb-4 overflow-hidden border border-slate-800">
                    <div class="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full" style="width: ${sm.progress}%"></div>
                  </div>
                </div>

                <div class="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span class="text-xs font-mono font-bold text-amber-400 flex items-center space-x-1">
                    <i data-lucide="zap" class="w-3.5 h-3.5 fill-current"></i>
                    <span>+${sm.xpReward} XP</span>
                  </span>

                  <button 
                    onclick="window.__focusApp.startSkillMission('${sm.id}')"
                    class="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm flex items-center space-x-1.5"
                  >
                    <i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i>
                    <span>Launch 25m Mission Sprint</span>
                  </button>
                </div>

              </div>
            `).join('')}
          </div>
        </div>
      `}

    </div>
  `;
}