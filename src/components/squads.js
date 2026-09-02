// Squad Challenges Component - Social Accountability & Team Focus Goals

export function renderSquadsPage(state) {
  const { squads, user } = state;

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div class="flex items-center space-x-2">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-white">Focus Squad Challenges</h1>
            <span class="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
              Social Accountability
            </span>
          </div>
          <p class="text-sm text-slate-400 mt-1">Focus becomes real when you build together. Group accountability with friends instead of studying in isolation with chatbots.</p>
        </div>

        <div class="flex items-center space-x-3">
          <button 
            onclick="alert('Invite link generated! Share with your classmates to form a 4-person Focus Squad.')"
            class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs transition-all flex items-center space-x-2"
          >
            <i data-lucide="user-plus" class="w-4 h-4 text-emerald-400"></i>
            <span>+ Create / Join Squad</span>
          </button>
        </div>
      </div>

      <!-- Squad Cards Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        ${squads.map(sq => {
          return `
            <div class="glass-card p-6 sm:p-7 rounded-3xl border border-slate-800 flex flex-col justify-between relative group hover:border-emerald-500/40 transition-all shadow-xl">
              
              <div>
                <!-- Top Badge & Streak -->
                <div class="flex items-center justify-between mb-3">
                  <span class="text-xs font-mono px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                    ${sq.category}
                  </span>
                  
                  <div class="flex items-center space-x-2 font-mono text-xs text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/30">
                    <i data-lucide="flame" class="w-3.5 h-3.5 text-amber-400"></i>
                    <span>${sq.streakDays}d Squad Streak</span>
                  </div>
                </div>

                <!-- Squad Title & Weekly Goal -->
                <h3 class="text-xl font-bold text-white mb-1.5 group-hover:text-emerald-300 transition-colors">
                  ${sq.name}
                </h3>
                
                <p class="text-xs text-slate-300 leading-relaxed mb-4">
                  Weekly Goal: <strong class="text-white font-mono">${sq.weeklyFocusGoalHours} hours</strong> of deep focus • <span class="text-emerald-400 font-mono font-bold">${sq.currentWeeklyHours}h completed (${sq.progress}%)</span>
                </p>

                <!-- Weekly Progress Bar -->
                <div class="w-full bg-slate-900 h-2.5 rounded-full mb-6 overflow-hidden border border-slate-800">
                  <div class="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full transition-all duration-500" style="width: ${sq.progress}%"></div>
                </div>

                <!-- Weekly Squad Milestone Challenge -->
                <div class="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80 mb-6 flex items-start space-x-3 text-xs">
                  <div class="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <i data-lucide="target" class="w-4 h-4"></i>
                  </div>
                  <div>
                    <div class="text-[10px] font-mono uppercase text-slate-400">Weekly Squad Challenge</div>
                    <div class="text-slate-200 font-medium mt-0.5">${sq.weeklyChallenge}</div>
                  </div>
                </div>

                <!-- Member Focus Contributions (Friendly Leaderboard) -->
                <div class="space-y-2.5 mb-6">
                  <div class="text-[11px] font-mono text-slate-400 uppercase">Squad Member Focus Log</div>
                  
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    ${sq.members.map(m => {
                      const isMe = m.name === user.name;
                      return `
                        <div class="p-2.5 rounded-xl bg-slate-900/60 border ${isMe ? 'border-cyan-500/40 bg-cyan-950/20' : 'border-slate-800/70'} flex items-center justify-between text-xs">
                          <div class="flex items-center space-x-2.5">
                            <img src="${m.avatar}" class="w-7 h-7 rounded-full object-cover ring-1 ring-slate-700" />
                            <div>
                              <div class="font-bold text-white flex items-center space-x-1">
                                <span>${m.name.split(' ')[0]}</span>
                                ${isMe ? '<span class="text-[9px] px-1 rounded bg-cyan-500/20 text-cyan-300 font-mono">You</span>' : ''}
                              </div>
                              <div class="text-[10px] text-slate-400 font-mono">${m.role}</div>
                            </div>
                          </div>
                          <div class="text-right font-mono">
                            <div class="text-emerald-400 font-bold">${m.focusHours}h</div>
                            <div class="text-[9px] text-slate-400">${m.status}</div>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>

                <!-- Squad Sprint Tasks -->
                <div class="space-y-2">
                  <div class="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                    <span>SPRINT OBJECTIVES</span>
                    <button 
                      onclick="const t = prompt('Enter new squad task:'); if(t) window.__focusApp.addSquadTask('${sq.id}', t);"
                      class="text-cyan-400 hover:text-cyan-300 font-semibold"
                    >
                      + Add Task
                    </button>
                  </div>

                  ${sq.tasks.map(t => {
                    const isDone = t.status === 'completed';
                    return `
                      <div class="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between text-xs">
                        <div class="flex items-center space-x-2.5">
                          <input 
                            type="checkbox" 
                            ${isDone ? 'checked' : ''}
                            onchange="window.__focusApp.toggleSquadTask('${sq.id}', '${t.id}')"
                            class="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                          />
                          <span class="${isDone ? 'line-through text-slate-500' : 'text-slate-200 font-medium'}">
                            ${t.title}
                          </span>
                        </div>
                        <span class="text-[10px] font-mono text-slate-400">${t.assignedTo}</span>
                      </div>
                    `;
                  }).join('')}
                </div>

              </div>

              <!-- Launch Focus Sprint for Squad -->
              <div class="pt-6 border-t border-slate-800/80 mt-6">
                <button 
                  onclick="window.__focusApp.startSquadFocusSprint('${sq.id}')"
                  class="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-glow-neon transition-all flex items-center justify-center space-x-2"
                >
                  <i data-lucide="play" class="w-4 h-4 fill-current"></i>
                  <span>Start 25m Focus Session for Squad Goal</span>
                </button>
              </div>

            </div>
          `;
        }).join('')}
      </div>

    </div>
  `;
}