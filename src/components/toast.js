// Toast Notification Stack Component

export function renderToastStack(state) {
  const { toasts } = state;
  if (!toasts || toasts.length === 0) return '';

  return `
    <div class="fixed top-20 right-5 z-50 flex flex-col space-y-2 pointer-events-none max-w-sm w-full">
      ${toasts.map(t => {
        const isSuccess = t.type === 'success';
        const isWarning = t.type === 'warning';
        const borderCol = isSuccess ? 'border-emerald-500/40' : isWarning ? 'border-amber-500/40' : 'border-cyan-500/40';
        const textCol = isSuccess ? 'text-emerald-300' : isWarning ? 'text-amber-300' : 'text-cyan-300';
        const icon = isSuccess ? 'check-circle' : isWarning ? 'alert-triangle' : 'info';

        return `
          <div class="pointer-events-auto glass-card p-3.5 rounded-2xl border ${borderCol} shadow-2xl flex items-start space-x-3 animate-fadeIn">
            <div class="${textCol} mt-0.5 shrink-0">
              <i data-lucide="${icon}" class="w-4 h-4"></i>
            </div>
            <div class="flex-grow text-xs">
              <div class="font-bold text-white">${t.title}</div>
              <div class="text-[11px] text-slate-300 mt-0.5 leading-snug">${t.message}</div>
            </div>
            <button 
              onclick="window.__focusApp.removeToast('${t.id}')"
              class="text-slate-400 hover:text-white p-1 shrink-0"
            >
              <i data-lucide="x" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        `;
      }).join('')}
    </div>
  `;
}