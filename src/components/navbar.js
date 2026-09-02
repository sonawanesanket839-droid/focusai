// Modern Glass Navbar with updated SIH Navigation (Dashboard, Focus, Challenges, Squads, Rewards, AI Coach, Profile)

export function renderNavbar(state, onNavigate) {
  const { currentView, user, scoreDeltaNotice } = state;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
    { id: 'focus', label: 'Focus', icon: 'timer' },
    { id: 'challenges', label: 'Challenges', icon: 'zap' },
    { id: 'squads', label: 'Squads', icon: 'users' },
    { id: 'rewards', label: 'Rewards', icon: 'ticket' },
    { id: 'coach', label: 'AI Coach', icon: 'bot' },
    { id: 'profile', label: 'Profile', icon: 'user' }
  ];

  return `
    <header class="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#090A0F]/85 backdrop-blur-xl transition-all">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        <!-- Logo & Brand -->
        <div class="flex items-center space-x-3 cursor-pointer group" onclick="window.__focusApp.navigate('landing')">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-fuchsia-500 p-[1px] shadow-glow-cyan transition-transform group-hover:scale-105">
            <div class="w-full h-full bg-[#0E101A] rounded-[11px] flex items-center justify-center">
              <svg class="w-5 h-5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="m4.93 4.93 4.24 4.24"/>
                <path d="m14.83 9.17 4.24-4.24"/>
                <path d="m14.83 14.83 4.24 4.24"/>
                <path d="m9.17 14.83-4.24 4.24"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </div>
          </div>
          <div>
            <div class="flex items-center space-x-1.5">
              <span class="font-extrabold text-xl tracking-tight text-white font-sans">Focus<span class="text-cyan-400">AI</span></span>
              <span class="text-[9px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono">SIH 2026</span>
            </div>
            <p class="text-[10px] text-slate-400 font-mono hidden sm:block">Attention Training Platform</p>
          </div>
        </div>

        <!-- Desktop Navigation Links -->
        <nav class="hidden lg:flex items-center space-x-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80 shadow-inner">
          ${navItems.map(item => {
            const isActive = currentView === item.id;
            return `
              <button 
                onclick="window.__focusApp.navigate('${item.id}')"
                class="flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/30 text-cyan-300 border border-cyan-400/40 shadow-sm shadow-cyan-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }"
              >
                <i data-lucide="${item.icon}" class="w-3.5 h-3.5"></i>
                <span>${item.label}</span>
              </button>
            `;
          }).join('')}
        </nav>

        <!-- Right Controls: SIH Demo Pill, XP Pill, Focus Score, User Avatar -->
        <div class="flex items-center space-x-2.5">
          
          <!-- SIH 1-Min Demo Trigger Button -->
          <button 
            onclick="window.__focusApp.startSIHDemoTour()"
            title="Run 1-Click Interactive SIH Demo Walkthrough"
            class="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 hover:from-cyan-500/20 hover:to-indigo-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold transition-all shadow-sm"
          >
            <span class="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span>SIH Demo</span>
          </button>

          <!-- XP Pill -->
          <div 
            onclick="window.__focusApp.navigate('rewards')"
            class="cursor-pointer flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold hover:bg-amber-500/20 transition-all font-mono"
            title="Focus XP Balance (Click to open Rewards)"
          >
            <i data-lucide="zap" class="w-3.5 h-3.5 text-amber-400 fill-current"></i>
            <span>${user.xp} XP</span>
          </div>

          <!-- Focus Score Badge with Delta Animation -->
          <div 
            onclick="window.__focusApp.navigate('dashboard')"
            class="cursor-pointer relative flex items-center space-x-1 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold hover:bg-cyan-500/20 transition-all shadow-glow-cyan font-mono"
            title="AI Focus Score"
          >
            <span class="text-[10px] text-slate-400 uppercase">Score</span>
            <span class="text-cyan-400 text-sm font-extrabold">${user.focusScore}</span>
            
            ${scoreDeltaNotice ? `
              <span class="absolute -top-3 -right-2 px-1.5 py-0.5 rounded-full text-[10px] font-mono font-extrabold ${
                scoreDeltaNotice.type === 'negative' 
                  ? 'bg-rose-500 text-white shadow-glow-pink' 
                  : 'bg-emerald-500 text-slate-950 shadow-glow-neon'
              }">
                ${scoreDeltaNotice.text}
              </span>
            ` : ''}
          </div>

          <!-- User Avatar -->
          <div 
            onclick="window.__focusApp.navigate('profile')"
            class="cursor-pointer relative group flex items-center"
          >
            <img 
              src="${user.avatar}" 
              alt="${user.name}"
              class="w-8 h-8 rounded-full object-cover border-2 border-cyan-400/40 group-hover:border-cyan-400 transition-all"
            />
            <span class="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 border-2 border-[#090A0F]"></span>
          </div>

          <!-- Mobile Menu Hamburger Button -->
          <button 
            id="mobileMenuBtn"
            onclick="window.__focusApp.toggleMobileMenu()"
            class="lg:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
          >
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>

        </div>
      </div>

      <!-- Mobile Dropdown Drawer -->
      <div id="mobileMenuDrawer" class="hidden lg:hidden border-b border-slate-800 bg-[#0E101A] px-4 pt-2 pb-4 space-y-2">
        <div class="grid grid-cols-2 gap-2 pt-2">
          ${navItems.map(item => `
            <button 
              onclick="window.__focusApp.navigate('${item.id}'); window.__focusApp.toggleMobileMenu(false);"
              class="flex items-center space-x-2 px-3 py-2 rounded-lg text-xs font-medium text-left ${
                currentView === item.id ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-slate-900/60 text-slate-300'
              }"
            >
              <i data-lucide="${item.icon}" class="w-4 h-4 text-cyan-400"></i>
              <span>${item.label}</span>
            </button>
          `).join('')}
        </div>
        <div class="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
          <button 
            onclick="window.__focusApp.startSIHDemoTour(); window.__focusApp.toggleMobileMenu(false);"
            class="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold"
          >
            <span class="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span>Run 1-Min SIH Demo</span>
          </button>
        </div>
      </div>
    </header>
  `;
}