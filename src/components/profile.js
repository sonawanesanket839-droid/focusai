// Profile Page Component with Level Progression, Achievement Badges, and Activity History

export function renderProfilePage(state) {
  const { user, badges, completedChallengeIds, projects } = state;

  const totalHours = Math.floor(user.totalFocusMinutes / 60);
  const totalMins = user.totalFocusMinutes % 60;
  const totalTimeFormatted = `${totalHours}h ${totalMins}m`;

  const nextLevelXP = 600;
  const currentXP = user.xp;
  const levelProgress = Math.min(100, Math.round((currentXP / nextLevelXP) * 100));

  return `
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      <!-- Profile Header Hero Card -->
      <div class="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 relative overflow-hidden shadow-2xl">
        <div class="absolute -top-24 -right-24 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-24 -left-24 w-60 h-60 bg-purple-500/10 rounded-full blur-3xl"></div>

        <div class="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 relative">
          
          <!-- Avatar and Name -->
          <div class="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-5 text-center sm:text-left">
            <div class="relative">
              <img 
                src="${user.avatar}" 
                alt="${user.name}" 
                class="w-24 h-24 rounded-2xl object-cover border-2 border-cyan-400/50 shadow-glow-cyan"
              />
              <span class="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-cyan-500 text-slate-950 font-extrabold text-[10px] font-mono shadow-md">
                LVL 3
              </span>
            </div>
            <div>
              <div class="flex items-center justify-center sm:justify-start space-x-2">
                <h1 class="text-2xl sm:text-3xl font-extrabold text-white">${user.name}</h1>
                <i data-lucide="badge-check" class="w-5 h-5 text-cyan-400"></i>
              </div>
              <p class="text-xs font-mono text-slate-400">${user.handle} • FocusAI Member since Jan 2026</p>
              <div class="inline-flex items-center space-x-2 mt-2 px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-300">
                <i data-lucide="shield" class="w-3.5 h-3.5 text-cyan-400"></i>
                <span class="font-semibold text-cyan-300">${user.level}</span>
              </div>
            </div>
          </div>

          <!-- Quick Action: Share Card -->
          <button 
            onclick="alert('Focus Score card copied to clipboard! Ready to share on X / LinkedIn / Discord.')"
            class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs transition-all flex items-center space-x-2 shrink-0"
          >
            <i data-lucide="share-2" class="w-4 h-4 text-cyan-400"></i>
            <span>Share Focus Streak</span>
          </button>

        </div>

        <!-- Level XP Progress Bar -->
        <div class="mt-8 pt-6 border-t border-slate-800/80">
          <div class="flex items-center justify-between text-xs font-mono text-slate-300 mb-2">
            <span>Level 3 Progression</span>
            <span><strong class="text-cyan-400">${currentXP}</strong> / ${nextLevelXP} XP (Level 4 unlock)</span>
          </div>
          <div class="w-full bg-slate-900 h-3 rounded-full overflow-hidden border border-slate-800">
            <div class="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 h-full rounded-full transition-all duration-700" style="width: ${levelProgress}%"></div>
          </div>
        </div>

      </div>

      <!-- Core Statistics Cards Grid (6 Stats) -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
        
        <div class="glass-card p-4 rounded-2xl border border-slate-800">
          <div class="text-[10px] font-mono text-slate-400 uppercase">Focus Score</div>
          <div class="text-2xl font-extrabold text-cyan-400 font-mono mt-1">${user.focusScore}</div>
          <div class="text-[10px] text-emerald-400 font-mono mt-0.5">Top 8% Gen-Z</div>
        </div>

        <div class="glass-card p-4 rounded-2xl border border-slate-800">
          <div class="text-[10px] font-mono text-slate-400 uppercase">Total Focus</div>
          <div class="text-2xl font-extrabold text-indigo-300 font-mono mt-1">${totalTimeFormatted}</div>
          <div class="text-[10px] text-slate-400 font-mono mt-0.5">All-time</div>
        </div>

        <div class="glass-card p-4 rounded-2xl border border-slate-800">
          <div class="text-[10px] font-mono text-slate-400 uppercase">Streak</div>
          <div class="text-2xl font-extrabold text-amber-300 font-mono mt-1">${user.streakDays}d</div>
          <div class="text-[10px] text-amber-400 font-mono mt-0.5">Active Fire 🔥</div>
        </div>

        <div class="glass-card p-4 rounded-2xl border border-slate-800">
          <div class="text-[10px] font-mono text-slate-400 uppercase">Total XP</div>
          <div class="text-2xl font-extrabold text-fuchsia-300 font-mono mt-1">${user.xp}</div>
          <div class="text-[10px] text-fuchsia-400 font-mono mt-0.5">+45 XP today</div>
        </div>

        <div class="glass-card p-4 rounded-2xl border border-slate-800">
          <div class="text-[10px] font-mono text-slate-400 uppercase">Challenges</div>
          <div class="text-2xl font-extrabold text-emerald-300 font-mono mt-1">${user.completedChallengesCount}</div>
          <div class="text-[10px] text-emerald-400 font-mono mt-0.5">Drills won</div>
        </div>

        <div class="glass-card p-4 rounded-2xl border border-slate-800">
          <div class="text-[10px] font-mono text-slate-400 uppercase">Projects</div>
          <div class="text-2xl font-extrabold text-purple-300 font-mono mt-1">${projects.length}</div>
          <div class="text-[10px] text-purple-400 font-mono mt-0.5">Active squads</div>
        </div>

      </div>

      <!-- Achievement Badges & Milestones -->
      <div class="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="text-lg font-bold text-white">Attention Mastery Badges</h2>
            <p class="text-xs text-slate-400">Gamified milestones earned through sustained deep work.</p>
          </div>
          <span class="text-xs font-mono text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30">
            5/6 Unlocked
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${badges.map(b => `
            <div class="p-4 rounded-2xl border ${
              b.unlocked 
                ? 'bg-slate-900/70 border-cyan-500/30 hover:border-cyan-500/60' 
                : 'bg-slate-950/40 border-slate-800/60 opacity-60'
            } transition-all flex items-start space-x-3.5">
              
              <div class="w-10 h-10 rounded-xl ${
                b.unlocked ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-slate-800 text-slate-500'
              } flex items-center justify-center shrink-0">
                <i data-lucide="${b.icon}" class="w-5 h-5"></i>
              </div>

              <div>
                <div class="flex items-center space-x-2">
                  <h3 class="text-sm font-bold text-white">${b.title}</h3>
                  ${b.unlocked ? '<span class="text-[10px] text-emerald-400 font-mono">✓</span>' : '<i data-lucide="lock" class="w-3 h-3 text-slate-500"></i>'}
                </div>
                <p class="text-xs text-slate-400 mt-1 leading-snug">${b.desc}</p>
                <div class="text-[10px] font-mono text-slate-500 mt-2">${b.date}</div>
              </div>

            </div>
          `).join('')}
        </div>
      </div>

    </div>
  `;
}
