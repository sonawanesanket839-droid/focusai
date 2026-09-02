// Rewards Store Component - Redeem Focus XP for Prototype Coupons & Habit Perks

export function renderRewardsPage(state) {
  const { user, rewards, activeRedeemedVoucher } = state;

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      <!-- Top Header & XP Balance Card -->
      <div class="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div>
          <div class="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono mb-2">
            <i data-lucide="award" class="w-3.5 h-3.5"></i>
            <span>FOCUS HABIT REWARDS STORE</span>
          </div>
          <h1 class="text-2xl sm:text-4xl font-extrabold text-white font-sans">
            Redeem Your <span class="text-amber-400">Focus XP</span>
          </h1>
          <p class="text-xs sm:text-sm text-slate-400 font-mono mt-1 max-w-xl">
            FocusAI rewards improvement in focus quality and consistency. Redeem earned XP for prototype learning perks and audio themes.
          </p>
        </div>

        <!-- Current XP & Level Badge -->
        <div class="bg-slate-950/80 p-5 rounded-2xl border border-amber-500/30 flex items-center space-x-5 shrink-0 shadow-glow-cyan">
          <div>
            <div class="text-[10px] font-mono text-slate-400 uppercase">Available Focus Balance</div>
            <div class="text-3xl font-extrabold text-amber-400 font-mono flex items-center space-x-1.5 mt-0.5">
              <i data-lucide="zap" class="w-6 h-6 fill-current"></i>
              <span>${user.xp} XP</span>
            </div>
            <div class="text-[11px] text-cyan-300 font-mono mt-1">${user.level}</div>
          </div>
          
          <button 
            onclick="window.__focusApp.navigate('focus')"
            class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-sm"
          >
            Earn More XP
          </button>
        </div>
      </div>

      <!-- Prototype Notice Banner -->
      <div class="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/20 flex items-start space-x-3 text-xs">
        <i data-lucide="info" class="w-4 h-4 text-cyan-400 mt-0.5 shrink-0"></i>
        <div class="text-slate-300 leading-relaxed">
          <strong class="text-cyan-300 font-mono">Prototype / Demo Rewards:</strong> These coupons and perks demonstrate the full habit reinforcement loop for hackathon evaluation. Real campus and partner API integrations can connect directly to this catalog.
        </div>
      </div>

      <!-- Rewards Catalog Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${rewards.map(item => {
          const canAfford = user.xp >= item.costXP;
          const isUnlocked = item.unlocked;

          return `
            <div class="glass-card glass-card-hover p-6 rounded-3xl border ${
              isUnlocked ? 'border-emerald-500/40 bg-emerald-950/10' : 'border-slate-800'
            } flex flex-col justify-between relative group shadow-xl">
              
              <div>
                <!-- Top Badge & Cost -->
                <div class="flex items-center justify-between mb-4">
                  <span class="text-[10px] font-mono px-2.5 py-0.5 rounded-full ${
                    isUnlocked ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-900 text-slate-400 border border-slate-800'
                  }">
                    ${item.tag}
                  </span>
                  
                  <div class="flex items-center space-x-1 font-mono text-xs ${
                    isUnlocked ? 'text-emerald-400 font-bold' : canAfford ? 'text-amber-400 font-bold' : 'text-slate-500'
                  }">
                    <i data-lucide="zap" class="w-3.5 h-3.5 fill-current"></i>
                    <span>${item.costXP} XP</span>
                  </div>
                </div>

                <!-- Icon & Title -->
                <div class="w-12 h-12 rounded-2xl ${
                  isUnlocked ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                } flex items-center justify-center mb-4 shadow-sm">
                  <i data-lucide="${item.icon || 'ticket'}" class="w-6 h-6"></i>
                </div>

                <h3 class="text-lg font-bold text-white mb-1.5 group-hover:text-amber-300 transition-colors">
                  ${item.title}
                </h3>
                <p class="text-xs text-slate-300 leading-relaxed mb-6">
                  ${item.description}
                </p>
              </div>

              <!-- Action Button -->
              <div class="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                ${isUnlocked ? `
                  <button 
                    onclick="window.__focusApp.redeemReward('${item.id}')"
                    class="w-full py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all"
                  >
                    <i data-lucide="check" class="w-4 h-4"></i>
                    <span>View Claimed Voucher</span>
                  </button>
                ` : `
                  <button 
                    onclick="window.__focusApp.redeemReward('${item.id}')"
                    class="w-full py-2.5 rounded-xl ${
                      canAfford 
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold shadow-sm' 
                        : 'bg-slate-900 border border-slate-800 text-slate-500 cursor-not-allowed'
                    } text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all"
                  >
                    <i data-lucide="unlock" class="w-4 h-4"></i>
                    <span>${canAfford ? 'Redeem with XP' : 'Need More XP'}</span>
                  </button>
                `}
              </div>

            </div>
          `;
        }).join('')}
      </div>

      <!-- Active Voucher Modal -->
      ${activeRedeemedVoucher ? renderVoucherModal(activeRedeemedVoucher) : ''}

    </div>
  `;
}

function renderVoucherModal(item) {
  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div class="glass-card max-w-md w-full p-8 rounded-3xl border border-emerald-500/40 shadow-2xl relative text-center">
        
        <div class="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-4 shadow-glow-neon animate-bounce">
          <i data-lucide="ticket" class="w-8 h-8"></i>
        </div>

        <span class="text-[10px] font-mono uppercase px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
          PROTOTYPE VOUCHER UNLOCKED
        </span>

        <h3 class="text-2xl font-extrabold text-white mt-3 mb-1">${item.title}</h3>
        <p class="text-xs text-slate-300 mb-6 font-mono">${item.description}</p>

        <!-- Voucher Code Box -->
        <div class="p-4 rounded-2xl bg-slate-950 border border-emerald-500/30 font-mono text-emerald-300 text-lg font-bold tracking-widest my-4 flex items-center justify-between">
          <span>${item.voucherCode || 'FOCUS-PRO-2026'}</span>
          <button 
            onclick="navigator.clipboard ? navigator.clipboard.writeText('${item.voucherCode}') : null; alert('Voucher code copied to clipboard!');"
            class="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 text-xs flex items-center space-x-1"
            title="Copy Code"
          >
            <i data-lucide="copy" class="w-4 h-4"></i>
          </button>
        </div>

        <p class="text-[11px] text-slate-500 font-mono mb-6">
          Demonstration voucher code active. Valid for student habit gamification.
        </p>

        <button 
          onclick="window.__focusApp.closeVoucherModal()"
          class="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
        >
          Done
        </button>

      </div>
    </div>
  `;
}