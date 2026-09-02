// Profile Page Component with Focus Stamina Progression, XP History & Achievement Badges

export function renderProfilePage(state) {
  const { user, badges, squads, focusChallenges, rewards } = state;
  const { metrics, xpHistory } = user;

  const totalHours = Math.floor(user.totalFocusMinutes / 60);
  const totalMins = user.totalFocusMinutes % 60;
  const totalTimeFormatted = `${totalHours}h ${totalMins}m`;

  const levelProgress = Math.min(100, Math.round((user.xp / user.nextLevelXp) * 100));

  return `
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      <!-- Profile Header Hero Card -->
      <div class="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 relative overflow-hidden shadow-2xl">
        <div class="absolute -top-24 -right-24 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div class="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 relative">
          
          <!-- Avatar and Name -->
          <div class="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-5 text-center sm:text-left">
            <div class="relative">
              <img 
                src="${user.avatar}" 
                alt="${user.name}" 
                class="w-24 h-24 rounded-3xl object-cover border-2 border-cyan-400/50 shadow-glow-cyan"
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
              <p class="text-xs font-mono text-slate-400">${user.handle} • FocusAI Attention Cohort 2026</p>
              
              <div class="flex items-center space-x-2 mt-2">
                <div class="inline-flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-300">
                  <i data-lucide="shield" class="w-3.5 h-3.5 text-cyan-400"></i>
                  <span class="font-semibold text-cyan-300">${user.level}</span>
                </div>
                <div class="inline-flex items-center space-x-1 px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 font-mono font-bold">
                  <i data-lucide="zap" class="w-3.5 h-3.5 fill-current"></i>
                  <span>${user.xp} XP</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Quick Action: Rewards Store -->
          <button 
            onclick="window.__focusApp.navigate('rewards')"
            class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 shrink-0 shadow-sm"
          >
            <i data-lucide="ticket" class="w-4 h-4"></i>
            <span>Redeem Rewards</span>
          </button>

        </div>

        <!-- Level XP Progress Bar -->
        <div class="mt-8 pt-6 border-t border-slate-800/80">
          <div class="flex items-center justify-between text-xs font-mono text-slate-300 mb-2">
            <span>${user.level} Progression</span>
            <span><strong class="text-amber-400">${user.xp}</strong> / ${user.nextLevelXp} XP (${user.nextLevelXp - user.xp} XP to Level 4: Flow Master)</span>
          </div>
          <div class="w-full bg-slate-900 h-3 rounded-full overflow-hidden border border-slate-800">
            <div class="bg-gradient-to-r from-amber-500 via-orange-500 to-cyan-400 h-full rounded-full transition-all duration-700" style="width: ${levelProgress}%"></div>
          </div>
        </div>

      </div>

      <!-- Measurable Improvement Summary Metrics Grid -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
        
        <div class="glass-card p-4 rounded-2xl border border-slate-800">
          <div class="text-[10px] font-mono text-slate-400 uppercase">Focus Stamina</div>
          <div class="text-2xl font-extrabold text-cyan-400 font-mono mt-1">${metrics.avgFocusTimeMinutes}m</div>
          <div class="text-[10px] text-emerald-400 font-mono mt-0.5">+${metrics.focusImprovementPercent}% this week</div>
        </div>

        <div class="glass-card p-4 rounded-2xl border border-slate-800">
          <div class="text-[10px] font-mono text-slate-400 uppercase">Switches/hr</div>
          <div class="text-2xl font-extrabold text-emerald-300 font-mono mt-1">${metrics.switchesPerHour}</div>
          <div class="text-[10px] text-emerald-400 font-mono mt-0.5">-${metrics.switchReductionPercent}% reduced</div>
        </div>

        <div class="glass-card p-4 rounded-2xl border border-slate-800">
          <div class="text-[10px] font-mono text-slate-400 uppercase">Focus Score</div>
          <div class="text-2xl font-extrabold text-cyan-400 font-mono mt-1">${user.focusScore}</div>
          <div class="text-[10px] text-cyan-300 font-mono mt-0.5">Top 8% Gen-Z</div>
        </div>

        <div class="glass-card p-4 rounded-2xl border border-slate-800">
          <div class="text-[10px] font-mono text-slate-400 uppercase">Streak</div>
          <div class="text-2xl font-extrabold text-amber-300 font-mono mt-1">${user.streakDays}d</div>
          <div class="text-[10px] text-amber-400 font-mono mt-0.5">Active Fire 🔥</div>
        </div>

        <div class="glass-card p-4 rounded-2xl border border-slate-800">
          <div class="text-[10px] font-mono text-slate-400 uppercase">Total Focus</div>
          <div class="text-2xl font-extrabold text-indigo-300 font-mono mt-1">${totalTimeFormatted}</div>
          <div class="text-[10px] text-slate-400 font-mono mt-0.5">All-time</div>
        </div>

        <div class="glass-card p-4 rounded-2xl border border-slate-800">
          <div class="text-[10px] font-mono text-slate-400 uppercase">Personal Best</div>
          <div class="text-2xl font-extrabold text-purple-300 font-mono mt-1">${metrics.personalBestMinutes}m</div>
          <div class="text-[10px] text-purple-400 font-mono mt-0.5">Uninterrupted</div>
        </div>

      </div>

      <!-- Middle Grid: XP Activity Log & Attention Mastery Badges -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <!-- Left: Recent XP Activity Feed -->
        <div class="glass-card p-6 sm:p-7 rounded-3xl border border-slate-800 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-base font-bold text-white">Recent XP Activity</h2>
              <span class="text-xs font-mono text-amber-400">Rewarded for Focus Quality</span>
            </div>
            
            <div class="space-y-2.5">
              ${xpHistory.map(item => `
                <div class="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between text-xs">
                  <div class="flex items-center space-x-2.5">
                    <div class="w-7 h-7 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center font-bold font-mono text-[10px]">
                      XP
                    </div>
                    <div>
                      <div class="font-bold text-slate-200">${item.title}</div>
                      <div class="text-[10px] text-slate-400 font-mono">${item.time} • ${item.tag}</div>
                    </div>
                  </div>
                  <span class="font-mono font-extrabold ${item.xp > 0 ? 'text-amber-400' : 'text-slate-400'}">
                    ${item.xp > 0 ? '+' : ''}${item.xp} XP
                  </span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="pt-4 border-t border-slate-800 mt-4 text-center">
            <button 
              onclick="window.__focusApp.navigate('challenges')"
              class="text-xs font-mono text-cyan-400 hover:text-cyan-300"
            >
              Complete Focus Challenges to Earn More XP →
            </button>
          </div>
        </div>

        <!-- Right: Attention Mastery Badges -->
        <div class="glass-card p-6 sm:p-7 rounded-3xl border border-slate-800">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-base font-bold text-white">Attention Mastery Badges</h2>
            <span class="text-xs font-mono text-cyan-400">5/6 Unlocked</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${badges.map(b => `
              <div class="p-3 rounded-2xl border ${
                b.unlocked ? 'bg-slate-900/70 border-cyan-500/30' : 'bg-slate-950/40 border-slate-800/60 opacity-60'
              } flex items-start space-x-3">
                
                <div class="w-9 h-9 rounded-xl ${
                  b.unlocked ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-slate-800 text-slate-500'
                } flex items-center justify-center shrink-0 mt-0.5">
                  <i data-lucide="${b.icon}" class="w-4 h-4"></i>
                </div>

                <div>
                  <div class="text-xs font-bold text-white flex items-center space-x-1">
                    <span>${b.title}</span>
                    ${b.unlocked ? '<span class="text-emerald-400 text-[10px]">✓</span>' : ''}
                  </div>
                  <div class="text-[11px] text-slate-400 mt-0.5 leading-snug">${b.desc}</div>
                </div>

              </div>
            `).join('')}
          </div>
        </div>

      </div>

    </div>
  `;
}