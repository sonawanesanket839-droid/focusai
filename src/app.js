// Main FocusAI Application Orchestrator & View Controller (SIH Attention Training Edition)

import { store } from './state.js';
import { renderNavbar } from './components/navbar.js';
import { renderLandingPage } from './components/landing.js';
import { renderDashboardPage } from './components/dashboard.js';
import { renderFocusSessionPage } from './components/focusSession.js';
import { renderInterventionModals } from './components/interventionModal.js';
import { renderChallengesPage } from './components/challenges.js';
import { renderSquadsPage } from './components/squads.js';
import { renderRewardsPage } from './components/rewards.js';
import { renderAICoachPage } from './components/aiCoach.js';
import { renderProfilePage } from './components/profile.js';
import { renderFloatingCoach } from './components/floatingCoach.js';
import { renderToastStack } from './components/toast.js';
import { renderSIHDemoModal } from './components/sihDemoModal.js';

let chartInstance = null;
window.__challengeTab = 'focus';

function renderApp() {
  const root = document.getElementById('root');
  if (!root) return;

  const state = store;
  const { currentView } = state;

  let mainContent = '';

  switch (currentView) {
    case 'landing':
      mainContent = renderLandingPage(state);
      break;
    case 'dashboard':
      mainContent = renderDashboardPage(state);
      break;
    case 'focus':
      mainContent = renderFocusSessionPage(state);
      break;
    case 'challenges':
      mainContent = renderChallengesPage(state);
      break;
    case 'squads':
    case 'projects':
      mainContent = renderSquadsPage(state);
      break;
    case 'rewards':
      mainContent = renderRewardsPage(state);
      break;
    case 'coach':
      mainContent = renderAICoachPage(state);
      break;
    case 'profile':
      mainContent = renderProfilePage(state);
      break;
    default:
      mainContent = renderLandingPage(state);
  }

  root.innerHTML = `
    <div class="min-h-screen flex flex-col bg-[#090A0F] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 relative">
      ${renderNavbar(state, (view) => store.navigate(view))}
      <main class="flex-grow">
        ${mainContent}
      </main>
      ${renderInterventionModals(state)}
      ${renderSIHDemoModal(state)}
      ${renderFloatingCoach(state)}
      ${renderToastStack(state)}
    </div>
  `;

  // Re-initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Initialize Chart.js if on dashboard
  if (currentView === 'dashboard') {
    setTimeout(initDashboardChart, 50);
  }

  // Auto-scroll chat boxes
  const pageChatBox = document.getElementById('chatMessagesBox');
  if (pageChatBox) {
    pageChatBox.scrollTop = pageChatBox.scrollHeight;
  }

  const floatingChatBox = document.getElementById('floatingChatMessagesBox');
  if (floatingChatBox) {
    floatingChatBox.scrollTop = floatingChatBox.scrollHeight;
  }
}

function initDashboardChart() {
  const ctx = document.getElementById('weeklyFocusChart');
  if (!ctx || !window.Chart) return;

  if (chartInstance) {
    chartInstance.destroy();
    chartInstance = null;
  }

  const { labels, focusScores, appSwitches } = store.weeklyData;

  chartInstance = new window.Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'AI Focus Score',
          data: focusScores,
          borderColor: '#00F2FE',
          backgroundColor: 'rgba(0, 242, 254, 0.12)',
          borderWidth: 3,
          fill: true,
          tension: 0.35,
          pointBackgroundColor: '#00F2FE',
          pointBorderColor: '#090A0F',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7,
          yAxisID: 'y'
        },
        {
          label: 'App Switches',
          data: appSwitches,
          borderColor: '#FFB800',
          backgroundColor: 'transparent',
          borderWidth: 2,
          borderDash: [5, 5],
          tension: 0.35,
          pointBackgroundColor: '#FFB800',
          pointBorderColor: '#090A0F',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: 'rgba(18, 20, 31, 0.95)',
          titleColor: '#fff',
          bodyColor: '#94A3B8',
          borderColor: 'rgba(255, 255, 255, 0.1)',
          borderWidth: 1,
          padding: 10,
          displayColors: true
        }
      },
      scales: {
        x: {
          grid: {
            color: 'rgba(255, 255, 255, 0.04)'
          },
          ticks: {
            color: '#64748B',
            font: { family: 'JetBrains Mono', size: 11 }
          }
        },
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          min: 40,
          max: 100,
          grid: {
            color: 'rgba(255, 255, 255, 0.04)'
          },
          ticks: {
            color: '#00F2FE',
            font: { family: 'JetBrains Mono', size: 10 }
          }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          min: 10,
          max: 60,
          grid: {
            drawOnChartArea: false
          },
          ticks: {
            color: '#FFB800',
            font: { family: 'JetBrains Mono', size: 10 }
          }
        }
      }
    }
  });
}

// Global App API for inline HTML event handlers
window.__focusApp = {
  navigate: (view) => store.navigate(view),
  setTimerMode: (mins, taskTitle = null, isRescue = false) => store.setTimerMode(mins, taskTitle, isRescue),
  startTimer: () => store.startTimer(),
  pauseTimer: () => store.pauseTimer(),
  resetTimer: () => store.resetTimer(),
  completeTimer: () => store.completeTimer(),
  setSoundtrack: (type) => store.setSoundtrack(type),
  setVolume: (vol) => store.setVolume(vol),
  attachTaskToTimer: (taskTitle) => {
    store.timer.activeProjectTitle = taskTitle || null;
    store.notify();
  },
  simulateDistraction: (msg = null) => store.simulateDistraction(msg),
  dismissIntervention: () => store.dismissIntervention(),
  startBreathingReset: () => store.startBreathingReset(),
  completeBreathingReset: () => store.completeBreathingReset(),
  closeBreathingModal: () => store.closeBreathingModal(),
  startFocusRescue: (mins) => store.startFocusRescue(mins),
  activateFocusMode: (mins) => store.activateFocusMode(mins),
  exitFocusMode: (completed) => store.exitFocusMode(completed),
  
  // SIH 60–90s Live Demo Walkthrough
  startSIHDemoTour: () => store.startSIHDemoTour(),
  setSIHDemoStep: (step) => store.setSIHDemoStep(step),
  toggleSIHAutoPlay: () => store.toggleSIHAutoPlay(),
  closeSIHDemoModal: () => store.closeSIHDemoModal(),

  // Focus Challenges & Skill Missions
  setChallengeTab: (tab) => {
    window.__challengeTab = tab;
    renderApp();
  },
  startFocusChallenge: (id) => store.startChallengeSession(id),
  startSkillMission: (id) => store.startSkillMission(id),

  // Squads
  startSquadFocusSprint: (squadId, taskTitle = null) => store.startSquadFocusSprint(squadId, taskTitle),
  toggleSquadTask: (squadId, taskId) => store.toggleSquadTask(squadId, taskId),
  addSquadTask: (squadId, taskTitle) => {
    const sq = store.squads.find(s => s.id === squadId);
    if (sq && taskTitle && taskTitle.trim()) {
      sq.tasks.push({
        id: 'st_' + Date.now(),
        title: taskTitle.trim(),
        status: 'in_progress',
        assignedTo: store.user.name
      });
      store.addToast('Squad Task Added! 🎯', `Added "${taskTitle}" to squad backlog.`, 'info');
      store.notify();
    }
  },

  // Rewards Store
  redeemReward: (rewardId) => store.redeemReward(rewardId),
  closeVoucherModal: () => store.closeVoucherModal(),

  // Floating AI Coach Zenith Handlers
  toggleFloatingChat: (force) => store.toggleFloatingChat(force),
  clearChatHistory: () => store.clearChatHistory(),
  sendCoachPrompt: (text) => store.sendCoachMessage(text),
  handleChatSubmit: (form) => {
    const input = form.chatInput;
    if (input && input.value.trim()) {
      store.sendCoachMessage(input.value.trim());
      input.value = '';
    }
  },
  handleFloatingChatSubmit: (form) => {
    const input = form.chatInput;
    if (input && input.value.trim()) {
      store.sendCoachMessage(input.value.trim());
      input.value = '';
    }
  },
  handleCoachAction: (type, data) => {
    if (type === 'focus_rescue') {
      store.startFocusRescue(data.minutes || 10);
    } else if (type === 'challenge_advance') {
      store.startChallengeSession(data.challengeId || 'fc1');
      store.isFloatingChatOpen = false;
    } else if (type === 'squad_sprint') {
      store.startSquadFocusSprint(data.squadId || 'sq1');
      store.isFloatingChatOpen = false;
    } else if (type === 'breathing') {
      store.startBreathingReset();
      store.isFloatingChatOpen = false;
    } else if (type === 'focus_mode') {
      store.activateFocusMode(data.minutes || 20);
    } else if (type === 'navigate') {
      store.navigate(data.view || 'dashboard');
      store.isFloatingChatOpen = false;
    }
  },
  removeToast: (id) => store.removeToast(id),
  toggleMobileMenu: (force) => {
    const drawer = document.getElementById('mobileMenuDrawer');
    if (drawer) {
      if (force !== undefined) {
        if (force) drawer.classList.remove('hidden');
        else drawer.classList.add('hidden');
      } else {
        drawer.classList.toggle('hidden');
      }
    }
  }
};

// Initial setup and subscriber
store.subscribe(() => {
  renderApp();
});

// Render initial state when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderApp);
} else {
  renderApp();
}