// Modern Glass Navbar with interactive state, badges, and mobile drawer

export function renderNavbar(state, onNavigate) {
  const { currentView, user, scoreDeltaNotice } = state;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
    { id: 'focus', label: 'Focus', icon: 'timer' },
    { id: 'challenges', label: 'Challenges', icon: 'zap' },
    { id: 'projects', label: 'Projects', icon: 'folder-kanban' },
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
              <span class="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">Gen-Z</span>
            </div>
            <p class="text-[10px] text-slate-400 font-mono hidden sm:block">Attention Training Platform</p>
          </div>
        </div>

        <!-- Desktop Navigation Links -->
        <nav class="hidden md:flex items-center space-x-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80 shadow-inner">
          ${navItems.map(item => {
            const isActive = currentView === item.id;
            return `
              <button 
                onclick="window.__focusApp.navigate('${item.id}')"
                class="flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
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

        <!-- Right Action Controls (Score, Streak, Distraction Simulator Button, Avatar) -->
        <div class="flex items-center space-x-3">
          
          <!-- Test Distraction Simulator Trigger Button -->
          <button 
            onclick="window.__focusApp.simulateDistraction()"
            title="Simulate Real-time App Switching Distraction"
            class="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-medium transition-all group shadow-sm hover:shadow-rose-500/20"
          >
            <span class="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
            <span class="text-[11px] font-mono">Simulate Distraction</span>
          </button>

          <!-- Streak Pill -->
          <div 
            onclick="window.__focusApp.navigate('profile')"
            class="cursor-pointer flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold hover:bg-amber-500/20 transition-all"
            title="Current Focus Streak"
          >
            <i data-lucide="flame" class="w-3.5 h-3.5 text-amber-400"></i>
            <span class="font-mono">${user.streakDays}d</span>
          </div>

          <!-- Dynamic Focus Score Badge with Delta Animation -->
          <div 
            onclick="window.__focusApp.navigate('dashboard')"
            class="cursor-pointer relative flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold hover:bg-cyan-500/20 transition-all shadow-glow-cyan"
            title="AI Focus Score"
          >
            <span class="text-[10px] text-slate-400 font-mono uppercase">Score</span>
            <span class="font-mono text-cyan-400 text-sm transition-all duration-300">${user.focusScore}</span>
            
            ${scoreDeltaNotice ? `
              <span class="absolute -top-3 -right-2 px-1.5 py-0.5 rounded-full text-[10px] font-mono font-extrabold animate-bounce ${
                scoreDeltaNotice.type === 'negative' 
                  ? 'bg-rose-500 text-white shadow-glow-pink' 
                  : 'bg-emerald-500 text-slate-950 shadow-glow-neon'
              }">
                ${scoreDeltaNotice.text}
              </span>
            ` : ''}
          </div>

          <!-- User Avatar & Profile Nav -->
          <div 
            onclick="window.__focusApp.navigate('profile')"
            class="cursor-pointer relative group flex items-center"
          >
            <img 
              src="${user.avatar}" 
              alt="${user.name}"
              class="w-9 h-9 rounded-full object-cover border-2 border-cyan-400/40 group-hover:border-cyan-400 transition-all"
            />
            <span class="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#090A0F]"></span>
          </div>

          <!-- Mobile Hamburger Menu Button -->
          <button 
            id="mobileMenuBtn"
            onclick="window.__focusApp.toggleMobileMenu()"
            class="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
          >
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>

        </div>
      </div>

      <!-- Mobile Dropdown Drawer -->
      <div id="mobileMenuDrawer" class="hidden md:hidden border-b border-slate-800 bg-[#0E101A] px-4 pt-2 pb-4 space-y-2">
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
        <div class="pt-2 border-t border-slate-800 flex items-center justify-between">
          <button 
            onclick="window.__focusApp.simulateDistraction(); window.__focusApp.toggleMobileMenu(false);"
            class="w-full flex items-center justify-center space-x-2 px-3 py-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium"
          >
            <span class="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
            <span>Simulate Distraction Intervene</span>
          </button>
        </div>
      </div>
    </header>
  `;
}
