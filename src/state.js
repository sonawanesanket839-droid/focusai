// Centralized reactive state manager for FocusAI with SIH Demo Walkthrough, Gamification, Challenges, Squads & Rewards

import { INITIAL_USER, INITIAL_APP_SWITCHES, FOCUS_CHALLENGES, SKILL_FOCUS_MISSIONS, SQUAD_CHALLENGES, REWARDS_CATALOG, BADGES_DATA, WEEKLY_DATA } from './data.js';
import { soundEngine } from './audio.js';

class StateStore {
  constructor() {
    this.listeners = new Set();
    this.timerInterval = null;
    this.breathingInterval = null;
    this.focusModeInterval = null;
    this.scoreDeltaNotice = null;
    this.isFloatingChatOpen = false;
    this.isCoachTyping = false;
    this.chatContext = { lastTopic: null, lastItem: null };
    this.toasts = [];
    this.lastTelemetryTime = "2 min ago";
    this.activeRedeemedVoucher = null;
    
    // Dedicated SIH Live Demo Tour State (60–90s Judge Evaluation Flow)
    this.sihDemo = {
      isOpen: false,
      currentStep: 1, // 1 to 7
      isAutoPlaying: true,
      autoPlayTimer: null,
      breathingSecondsLeft: 38,
      breathingPhase: 'Inhale gently (4s)'
    };

    this.loadState();
  }

  loadState() {
    try {
      const savedUser = localStorage.getItem('focusai_user');
      const savedSquads = localStorage.getItem('focusai_squads');
      const savedFocusChallenges = localStorage.getItem('focusai_focus_challenges');
      const savedRewards = localStorage.getItem('focusai_rewards');
      const savedChat = localStorage.getItem('focusai_chat');

      this.user = savedUser ? JSON.parse(savedUser) : { ...INITIAL_USER };
      this.squads = savedSquads ? JSON.parse(savedSquads) : SQUAD_CHALLENGES;
      this.focusChallenges = savedFocusChallenges ? JSON.parse(savedFocusChallenges) : FOCUS_CHALLENGES;
      this.skillMissions = [...SKILL_FOCUS_MISSIONS];
      this.rewards = savedRewards ? JSON.parse(savedRewards) : REWARDS_CATALOG;
      this.chatHistory = savedChat ? JSON.parse(savedChat) : [
        {
          id: 'm1',
          sender: 'coach',
          text: `Hey Alex! ⚡ Zenith here. Your Focus Score is ${this.user.focusScore}/100 with an average uninterrupted focus time of ${this.user.metrics.avgFocusTimeMinutes} min (+${this.user.metrics.focusImprovementPercent}% this week). How can I support your attention training right now?`,
          time: 'Just now',
          actions: [
            { id: 'act_fc1', label: 'Continue 7-Day Focus Challenge', type: 'challenge_advance', challengeId: 'fc1', icon: 'zap', primary: true },
            { id: 'act_squad', label: 'Squad Goal (72%)', type: 'navigate', view: 'squads', icon: 'users' }
          ],
          suggestions: [
            "I can't focus today",
            "I keep checking Instagram",
            "Give me a 10-minute challenge",
            "Why is my focus score dropping?",
            "Help me with my squad goal"
          ]
        }
      ];
    } catch (e) {
      this.user = { ...INITIAL_USER };
      this.squads = SQUAD_CHALLENGES;
      this.focusChallenges = FOCUS_CHALLENGES;
      this.skillMissions = SKILL_FOCUS_MISSIONS;
      this.rewards = REWARDS_CATALOG;
      this.chatHistory = [];
    }

    this.appSwitches = [...INITIAL_APP_SWITCHES];
    this.weeklyData = { ...WEEKLY_DATA };
    this.badges = [...BADGES_DATA];

    // Current screen navigation: landing | dashboard | focus | challenges | squads | rewards | coach | profile
    this.currentView = 'landing';

    // Timer state (Solid & Stable, No Flashing)
    this.timer = {
      mode: 25,
      title: 'Deep Focus',
      subtitle: 'Stay with one task. No switching.',
      isRescueMode: false,
      secondsLeft: 25 * 60,
      totalSeconds: 25 * 60,
      status: 'idle',
      activeTaskId: null,
      activeProjectTitle: null,
      soundtrack: 'none',
      volume: 0.5
    };

    // Intervention Modal state
    this.intervention = {
      isOpen: false,
      isBreathingModalOpen: false,
      breathingTimeLeft: 60,
      breathCount: 1,
      breathingPhase: 'Inhale slowly (5s)',
      isResetComplete: false,
      switchCount: 6,
      timeWindowMinutes: 8,
      previousScore: 72,
      customMessage: null
    };

    // 20-min Focus Mode state
    this.focusMode = {
      isActive: false,
      secondsLeft: 20 * 60,
      totalSeconds: 20 * 60,
      blockedAppsCount: 6,
      interceptedAttempts: 0
    };

    this.activeChallengeModal = null;
  }

  saveState() {
    try {
      localStorage.setItem('focusai_user', JSON.stringify(this.user));
      localStorage.setItem('focusai_squads', JSON.stringify(this.squads));
      localStorage.setItem('focusai_focus_challenges', JSON.stringify(this.focusChallenges));
      localStorage.setItem('focusai_rewards', JSON.stringify(this.rewards));
      localStorage.setItem('focusai_chat', JSON.stringify(this.chatHistory));
    } catch (e) {
      console.warn('Storage save failed:', e);
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.saveState();
    this.listeners.forEach(fn => fn(this));
  }

  // Toast Notification System
  addToast(title, message, type = 'info') {
    const id = 'toast_' + Date.now();
    this.toasts.push({ id, title, message, type });
    this.notify();
    setTimeout(() => {
      this.toasts = this.toasts.filter(t => t.id !== id);
      this.notify();
    }, 4500);
  }

  removeToast(id) {
    this.toasts = this.toasts.filter(t => t.id !== id);
    this.notify();
  }

  triggerScoreAnimation(deltaText, type = 'positive') {
    this.scoreDeltaNotice = { text: deltaText, type };
    setTimeout(() => {
      this.scoreDeltaNotice = null;
      this.notify();
    }, 2500);
  }

  // Navigation
  navigate(view) {
    this.currentView = view;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.notify();
  }

  // Floating Chat Toggle
  toggleFloatingChat(force) {
    if (force !== undefined) {
      this.isFloatingChatOpen = force;
    } else {
      this.isFloatingChatOpen = !this.isFloatingChatOpen;
    }
    soundEngine.playClick();
    this.notify();
  }

  clearChatHistory() {
    this.chatHistory = [
      {
        id: 'm1',
        sender: 'coach',
        text: `Hey Alex! ⚡ Zenith here. Focus Score is ${this.user.focusScore}/100. Average uninterrupted focus is ${this.user.metrics.avgFocusTimeMinutes}m (+${this.user.metrics.focusImprovementPercent}%). What are we working on?`,
        time: 'Just now',
        actions: [
          { id: 'act_rescue', label: 'Start Focus Rescue', type: 'focus_rescue', minutes: 10, icon: 'zap' }
        ],
        suggestions: [
          "I can't focus today",
          "I keep checking Instagram",
          "Give me a 10-minute challenge",
          "Why is my focus score dropping?",
          "Help me with my squad goal"
        ]
      }
    ];
    this.chatContext = { lastTopic: null, lastItem: null };
    this.notify();
  }

  // Focus Timer Actions
  setTimerMode(minutes, taskTitle = null, isRescue = false) {
    this.pauseTimer();
    this.timer.mode = minutes;
    this.timer.totalSeconds = minutes * 60;
    this.timer.secondsLeft = minutes * 60;
    this.timer.status = 'idle';
    this.timer.isRescueMode = isRescue;
    this.timer.title = isRescue ? 'Deep Focus Rescue' : (minutes >= 45 ? 'Deep Work Master' : 'Deep Focus');
    this.timer.subtitle = 'Stay with one task. No switching.';
    this.timer.activeProjectTitle = taskTitle || null;
    this.notify();
  }

  startTimer() {
    if (this.timer.status === 'running') return;
    this.timer.status = 'running';

    if (this.timer.soundtrack === 'binaural') soundEngine.playBinauralBeats();
    else if (this.timer.soundtrack === 'rain') soundEngine.playRainNoise();
    else if (this.timer.soundtrack === 'synth') soundEngine.playSynthDrone();

    if (this.timerInterval) clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      if (this.timer.secondsLeft > 0) {
        this.timer.secondsLeft--;
        this.notify();
      } else {
        this.completeTimer();
      }
    }, 1000);
    
    this.addToast('Deep Focus Active 🎯', `${this.timer.title} underway (${this.timer.mode}m). No switching.`, 'info');
    this.notify();
  }

  pauseTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    this.timer.status = 'paused';
    soundEngine.stop();
    this.notify();
  }

  resetTimer() {
    this.pauseTimer();
    this.timer.secondsLeft = this.timer.totalSeconds;
    this.timer.status = 'idle';
    this.notify();
  }

  completeTimer() {
    this.pauseTimer();
    this.timer.status = 'completed';
    soundEngine.playCompletionChime();

    // Reward XP based on focus quality
    const xpGain = this.timer.mode >= 45 ? 80 : this.timer.mode >= 25 ? 40 : 25;
    const focusGainMinutes = this.timer.mode;

    this.user.xp += xpGain;
    this.user.todayFocusMinutes += focusGainMinutes;
    this.user.totalFocusMinutes += focusGainMinutes;
    this.user.metrics.deepSessionsCompleted += 1;
    
    // Check level progression
    if (this.user.xp >= this.user.nextLevelXp) {
      this.user.level = "Level 4: Flow Master";
      this.user.nextLevelXp = 1000;
      this.addToast('Level Up! 🌟', 'You achieved Level 4: Flow Master!', 'success');
    }

    // Add to XP Activity History
    this.user.xpHistory.unshift({
      id: 'xp_' + Date.now(),
      title: `Deep Focus Session Completed (${focusGainMinutes}m)`,
      xp: xpGain,
      time: 'Just now',
      tag: 'Session'
    });

    // Measurable Improvement boost
    if (this.user.focusScore < 98) {
      this.user.focusScore = Math.min(100, this.user.focusScore + 4);
    }
    this.user.metrics.avgFocusTimeMinutes = Math.min(45, this.user.metrics.avgFocusTimeMinutes + 1);
    this.triggerScoreAnimation('+4', 'positive');

    // Advance 7-Day Focus Challenge if Day 4 active
    const fc1 = this.focusChallenges.find(c => c.id === 'fc1');
    if (fc1 && fc1.currentDay === 4) {
      fc1.days[3].done = true;
      fc1.currentDay = 5;
      fc1.progress = 71;
      this.user.xp += 60;
      this.user.xpHistory.unshift({
        id: 'xp_' + Date.now(),
        title: '7-Day Focus Challenge: Day 4 Cleared',
        xp: 60,
        time: 'Just now',
        tag: 'Challenge'
      });
      this.addToast('Challenge Step Cleared! ⚡', 'Day 4 of 7-Day Deep Focus Challenge completed (+60 XP)!', 'success');
    }

    // Update squad contribution
    if (this.squads.length > 0) {
      const sq = this.squads[0];
      sq.currentWeeklyHours = +(sq.currentWeeklyHours + (focusGainMinutes / 60)).toFixed(1);
      sq.progress = Math.min(100, Math.round((sq.currentWeeklyHours / sq.weeklyFocusGoalHours) * 100));
      const myMem = sq.members.find(m => m.name === this.user.name);
      if (myMem) myMem.focusHours = +(myMem.focusHours + (focusGainMinutes / 60)).toFixed(1);
    }

    this.addToast('Session Complete! 🎉', `+${xpGain} Focus XP earned! Focus Score is now ${this.user.focusScore}/100.`, 'success');

    if (window.confetti) {
      window.confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#00F2FE', '#8A2BE2', '#00FF9D', '#FF0080']
      });
    }

    this.notify();
  }

  setSoundtrack(type) {
    this.timer.soundtrack = type;
    if (this.timer.status === 'running') {
      if (type === 'binaural') soundEngine.playBinauralBeats();
      else if (type === 'rain') soundEngine.playRainNoise();
      else if (type === 'synth') soundEngine.playSynthDrone();
      else soundEngine.stop();
    }
    this.notify();
  }

  setVolume(vol) {
    this.timer.volume = vol;
    soundEngine.setVolume(vol);
    this.notify();
  }

  // Smart Distraction Intervention
  simulateDistraction(customMsg = null) {
    this.intervention.previousScore = this.user.focusScore;
    const targetScore = Math.max(45, this.user.focusScore - 14);
    this.user.focusScore = targetScore;
    this.triggerScoreAnimation('-14', 'negative');
    
    this.intervention.isOpen = true;
    this.intervention.isResetComplete = false;
    this.intervention.switchCount = 6;
    this.intervention.timeWindowMinutes = 8;
    this.intervention.customMessage = customMsg || "6 context switches detected in the last 8 minutes between study, WhatsApp, Instagram, and YouTube.";

    soundEngine.playClick();
    this.addToast('Attention Break Detected ⚠️', 'Context-switch anomaly detected. Smart intervention ready.', 'warning');
    this.notify();
  }

  dismissIntervention() {
    this.intervention.isOpen = false;
    this.notify();
  }

  startBreathingReset() {
    this.intervention.isOpen = false;
    this.intervention.isBreathingModalOpen = true;
    this.intervention.isResetComplete = false;
    this.intervention.breathingTimeLeft = 60;
    this.intervention.breathCount = 1;
    soundEngine.playSynthDrone();

    if (this.breathingInterval) clearInterval(this.breathingInterval);
    
    let cycleSec = 0;
    this.breathingInterval = setInterval(() => {
      if (this.intervention.breathingTimeLeft > 0) {
        this.intervention.breathingTimeLeft--;
        cycleSec = (cycleSec + 1) % 20;
        
        const currentBreath = Math.min(3, Math.floor((60 - this.intervention.breathingTimeLeft) / 20) + 1);
        this.intervention.breathCount = currentBreath;

        if (cycleSec < 5) this.intervention.breathingPhase = 'Inhale slowly (5s)';
        else if (cycleSec < 10) this.intervention.breathingPhase = 'Hold gently (5s)';
        else if (cycleSec < 15) this.intervention.breathingPhase = 'Exhale completely (5s)';
        else this.intervention.breathingPhase = 'Rest calm (5s)';
        
        this.notify();
      } else {
        clearInterval(this.breathingInterval);
        this.completeBreathingReset();
      }
    }, 1000);
    this.notify();
  }

  completeBreathingReset() {
    if (this.breathingInterval) clearInterval(this.breathingInterval);
    this.intervention.isResetComplete = true;
    soundEngine.stop();
    soundEngine.playCompletionChime();

    const restoreAmount = 14;
    this.user.focusScore = Math.min(100, this.user.focusScore + restoreAmount);
    this.user.xp += 20;
    this.user.xpHistory.unshift({
      id: 'xp_' + Date.now(),
      title: 'Attention Reset Completed (3 Breaths)',
      xp: 20,
      time: 'Just now',
      tag: 'Exercise'
    });
    this.triggerScoreAnimation(`+${restoreAmount}`, 'positive');

    this.addToast('Attention Reset Complete 🧘', `Nervous baseline stabilized. Focus Score restored to ${this.user.focusScore}/100.`, 'success');

    if (window.confetti) {
      window.confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    }

    this.notify();
  }

  closeBreathingModal() {
    if (this.breathingInterval) clearInterval(this.breathingInterval);
    this.intervention.isBreathingModalOpen = false;
    this.intervention.isResetComplete = false;
    soundEngine.stop();
    this.notify();
  }

  startFocusRescue(minutes = 10) {
    this.dismissIntervention();
    this.setTimerMode(minutes, 'Focus Rescue Sprint', true);
    this.navigate('focus');
    this.startTimer();
    this.isFloatingChatOpen = false;
    this.notify();
  }

  activateFocusMode(minutes = 20) {
    this.dismissIntervention();
    this.focusMode.isActive = true;
    this.focusMode.totalSeconds = minutes * 60;
    this.focusMode.secondsLeft = minutes * 60;
    this.focusMode.interceptedAttempts = 0;
    this.isFloatingChatOpen = false;
    soundEngine.playCompletionChime();

    if (this.focusModeInterval) clearInterval(this.focusModeInterval);
    this.focusModeInterval = setInterval(() => {
      if (this.focusMode.secondsLeft > 0) {
        this.focusMode.secondsLeft--;
        if (this.focusMode.secondsLeft % 45 === 0) {
          this.focusMode.interceptedAttempts++;
        }
        this.notify();
      } else {
        this.exitFocusMode(true);
      }
    }, 1000);

    this.addToast('Focus Shield Active 🛡️', 'Simulated context-switch blocking active for 20 minutes.', 'info');
    this.notify();
  }

  exitFocusMode(completed = false) {
    if (this.focusModeInterval) {
      clearInterval(this.focusModeInterval);
      this.focusModeInterval = null;
    }
    this.focusMode.isActive = false;
    if (completed) {
      this.user.xp += 35;
      this.user.focusScore = Math.min(100, this.user.focusScore + 8);
      this.user.xpHistory.unshift({
        id: 'xp_' + Date.now(),
        title: '20-min Focus Shield Defended',
        xp: 35,
        time: 'Just now',
        tag: 'Shield'
      });
      this.triggerScoreAnimation('+8', 'positive');
      soundEngine.playCompletionChime();
      this.addToast('Focus Mode Complete!', '+35 XP & Focus Score boosted!', 'success');
    }
    this.notify();
  }

  // Focus Challenges
  startChallengeSession(challengeId) {
    const ch = this.focusChallenges.find(c => c.id === challengeId);
    if (ch) {
      const mins = ch.targetMinutes || 25;
      this.setTimerMode(mins, ch.title, false);
      this.navigate('focus');
      this.startTimer();
      this.addToast('Challenge Sprint Active ⚡', `Goal: ${ch.title} (${mins}m). Maintain flow!`, 'info');
    }
  }

  startSkillMission(missionId) {
    const sm = this.skillMissions.find(m => m.id === missionId);
    if (sm) {
      this.setTimerMode(25, `${sm.title} - Sprint #${sm.completedSprints + 1}`, false);
      this.navigate('focus');
      this.startTimer();
      this.addToast('Skill Mission Sprint 🎯', `Focusing on: ${sm.title}`, 'info');
    }
  }

  // Rewards Store Redemption
  redeemReward(rewardId) {
    const item = this.rewards.find(r => r.id === rewardId);
    if (!item) return;

    if (item.unlocked) {
      this.activeRedeemedVoucher = item;
      this.notify();
      return;
    }

    if (this.user.xp < item.costXP) {
      this.addToast('Insufficient XP ⚠️', `You need ${item.costXP} XP (you have ${this.user.xp} XP). Complete more focus sessions!`, 'warning');
      soundEngine.playClick();
      return;
    }

    // Deduct XP and unlock reward
    this.user.xp -= item.costXP;
    item.unlocked = true;
    this.activeRedeemedVoucher = item;
    
    this.user.xpHistory.unshift({
      id: 'xp_' + Date.now(),
      title: `Redeemed: ${item.title}`,
      xp: -item.costXP,
      time: 'Just now',
      tag: 'Reward'
    });

    soundEngine.playCompletionChime();
    if (window.confetti) {
      window.confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
    }

    this.addToast('Reward Unlocked! 🎟️', `Claimed "${item.title}". Voucher code generated!`, 'success');
    this.notify();
  }

  closeVoucherModal() {
    this.activeRedeemedVoucher = null;
    this.notify();
  }

  // Squad Actions
  startSquadFocusSprint(squadId, taskTitle = null) {
    const sq = this.squads.find(s => s.id === squadId) || this.squads[0];
    const taskName = taskTitle || (sq.tasks.find(t => t.status !== 'completed') || { title: 'Squad Sprint' }).title;
    this.setTimerMode(25, `${sq.name}: ${taskName}`, false);
    this.navigate('focus');
    this.startTimer();
    this.addToast('Squad Sprint Active 👥', `Contributing focus hours to "${sq.name}".`, 'info');
  }

  toggleSquadTask(squadId, taskId) {
    const sq = this.squads.find(s => s.id === squadId);
    if (sq) {
      const task = sq.tasks.find(t => t.id === taskId);
      if (task) {
        task.status = task.status === 'completed' ? 'in_progress' : 'completed';
        if (task.status === 'completed') {
          this.user.xp += 25;
          this.user.xpHistory.unshift({
            id: 'xp_' + Date.now(),
            title: `Squad Task Cleared: ${task.title}`,
            xp: 25,
            time: 'Just now',
            tag: 'Squad'
          });
          soundEngine.playCompletionChime();
          this.addToast('Squad Task Complete! ✅', `+25 XP for finishing "${task.title}".`, 'success');
        }
        this.notify();
      }
    }
  }

  // Dedicated SIH Interactive Live Demo Tour (60–90s Step-by-Step Flow)
  startSIHDemoTour() {
    this.sihDemo.isOpen = true;
    this.sihDemo.currentStep = 1;
    this.sihDemo.isAutoPlaying = true;
    this.sihDemo.breathingSecondsLeft = 38;
    this.sihDemo.breathingPhase = 'Inhale gently (4s)';
    soundEngine.playClick();
    this.notify();
  }

  setSIHDemoStep(step) {
    this.sihDemo.currentStep = Math.max(1, Math.min(7, step));
    soundEngine.playClick();

    // Trigger state changes per step for realistic live updates
    if (step === 4) {
      this.sihDemo.breathingSecondsLeft = 38;
      this.sihDemo.breathingPhase = 'Exhale slowly (5s)';
    } else if (step === 5) {
      this.user.focusScore = 76;
      this.user.xp = 520;
      this.triggerScoreAnimation('+4', 'positive');
      if (window.confetti) {
        window.confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
      }
    } else if (step === 6) {
      const fc1 = this.focusChallenges.find(c => c.id === 'fc1');
      if (fc1) {
        fc1.currentDay = 5;
        fc1.progress = 71;
        fc1.days[3].done = true;
      }
    } else if (step === 7) {
      const rew1 = this.rewards.find(r => r.id === 'rew1');
      if (rew1) rew1.unlocked = true;
      if (window.confetti) {
        window.confetti({ particleCount: 80, spread: 75, origin: { y: 0.6 } });
      }
    }
    this.notify();
  }

  toggleSIHAutoPlay() {
    this.sihDemo.isAutoPlaying = !this.sihDemo.isAutoPlaying;
    this.notify();
  }

  closeSIHDemoModal() {
    this.sihDemo.isOpen = false;
    this.notify();
  }

  // AI Attention Coach Zenith Conversation
  sendCoachMessage(userText) {
    if (!userText || !userText.trim()) return;

    const userMsg = {
      id: 'm_' + Date.now(),
      sender: 'user',
      text: userText.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    this.chatHistory.push(userMsg);
    this.isCoachTyping = true;
    this.notify();

    setTimeout(() => {
      const reply = this.generateCoachResponse(userText.trim());
      this.isCoachTyping = false;
      this.chatHistory.push({
        id: 'm_' + Date.now(),
        sender: 'coach',
        text: reply.text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: reply.actions || [],
        card: reply.card || null,
        suggestions: reply.suggestions || []
      });
      soundEngine.playClick();
      this.notify();
    }, 700);
  }

  generateCoachResponse(rawQuery) {
    const query = rawQuery.toLowerCase();
    const { user, squads, chatContext } = this;
    const squad = squads[0] || { name: 'Focus Squad Alpha', progress: 72 };

    // 1. "I can't focus today"
    if (query.includes("can't focus") || query.includes("cannot focus") || query.includes("struggling") || query.includes("hard to focus")) {
      chatContext.lastTopic = 'focus_rescue';
      return {
        text: `I noticed your Focus Score is ${user.focusScore}/100, and you've had ${user.appSwitchesToday} context switches today. Your average uninterrupted focus is ${user.metrics.avgFocusTimeMinutes}m. Let's not force a long block—a 10-minute Focus Rescue will ease you back into flow.`,
        actions: [
          { id: 'act_rescue_10', label: 'Start Focus Rescue (10m)', type: 'focus_rescue', minutes: 10, icon: 'zap', primary: true },
          { id: 'act_reset_60', label: '60-sec Reset (+14 pts)', type: 'breathing', icon: 'wind' }
        ],
        suggestions: [
          "Why is my focus score dropping?",
          "Give me a 10-minute challenge",
          "Help me with my squad goal"
        ]
      };
    }

    // 2. "I keep checking Instagram" / Social loops
    if (query.includes("instagram") || query.includes("reels") || query.includes("tiktok") || query.includes("scroll") || query.includes("youtube")) {
      chatContext.lastTopic = 'social_loop';
      return {
        text: "You've switched contexts 6 times in the last 15 minutes. Short-form feeds trigger dopamine-seeking loops that fragment attention. Let's interrupt the neural loop with a 60-second breathing reset or shield your focus for 20 minutes.",
        actions: [
          { id: 'act_reset_60s', label: '60-sec Attention Reset', type: 'breathing', icon: 'wind', primary: true },
          { id: 'act_focus_mode', label: 'Start Focus Shield (20m)', type: 'focus_mode', minutes: 20, icon: 'shield' }
        ],
        suggestions: [
          "Why is my focus score dropping?",
          "I can't focus today",
          "Give me a 10-minute challenge"
        ]
      };
    }

    // 3. "Give me a 10-minute challenge" / Focus challenges
    if (query.includes("challenge") || query.includes("10-minute") || query.includes("drill")) {
      chatContext.lastTopic = 'challenge';
      return {
        text: `Based on your attention data, I recommend the 25-Minute No-Switch Challenge or advancing Day 4 of your 7-Day Deep Focus Challenge (+350 XP upon completion).`,
        card: {
          title: "7-Day Deep Focus Challenge (Day 4)",
          difficulty: "Medium",
          time: "25 minutes today",
          reward: "+350 XP Total",
          challengeId: "fc1"
        },
        actions: [
          { id: 'act_start_fc1', label: 'Start Day 4 Sprint (25m)', type: 'challenge_advance', challengeId: 'fc1', icon: 'zap', primary: true },
          { id: 'act_view_all_ch', label: 'View All Focus Challenges', type: 'navigate', view: 'challenges', icon: 'award' }
        ],
        suggestions: [
          "Make it easier",
          "Help me with my squad goal",
          "Why is my focus score dropping?"
        ]
      };
    }

    // 4. "Why is my focus score dropping?"
    if (query.includes("score dropping") || query.includes("why is my score") || query.includes("focus score") || query.includes("explain score")) {
      chatContext.lastTopic = 'score_analysis';
      return {
        text: `Your score (${user.focusScore}/100) is governed by focus quality, not screen time:\n\n• ${user.appSwitchesToday} context switches today (context-switch penalty)\n• ${user.metrics.switchesPerHour}/hr current switch rate (down from 14/hr)\n• Average uninterrupted focus: ${user.metrics.avgFocusTimeMinutes}m (+${user.metrics.focusImprovementPercent}% this week)\n\nCompleting a 25m single-task session will push your score above 78.`,
        actions: [
          { id: 'act_score_rescue', label: 'Start Deep Focus (25m)', type: 'focus_rescue', minutes: 25, icon: 'zap', primary: true },
          { id: 'act_score_reset', label: '60-sec Reset (+14 pts)', type: 'breathing', icon: 'wind' }
        ],
        suggestions: [
          "I can't focus today",
          "I keep checking Instagram",
          "Help me with my squad goal"
        ]
      };
    }

    // 5. "Help me with my squad goal"
    if (query.includes("squad") || query.includes("project") || query.includes("team") || query.includes("group")) {
      chatContext.lastTopic = 'squad';
      return {
        text: `Your group "${squad.name}" has completed ${squad.currentWeeklyHours}h of its 10h weekly deep focus goal (${squad.progress}% progress). Alex Rivera (you) has contributed 2.8 hours. Launch a 25-minute sprint to push your squad past 80%!`,
        actions: [
          { id: 'act_squad_sprint', label: 'Start 25m Squad Sprint', type: 'squad_sprint', squadId: 'sq1', icon: 'users', primary: true },
          { id: 'act_view_squads', label: 'View Squad Leaderboard', type: 'navigate', view: 'squads', icon: 'folder-kanban' }
        ],
        suggestions: [
          "Give me a 10-minute challenge",
          "Why is my focus score dropping?",
          "Analyze my focus"
        ]
      };
    }

    // Default response
    return {
      text: `FocusAI's core philosophy: "We don't want you to use your phone less. We want you to focus better." Your focus stamina has improved by +${user.metrics.focusImprovementPercent}% this week (${user.metrics.avgFocusTimeMinutes}m avg). What challenge or mission are we tackling?`,
      actions: [
        { id: 'act_def_focus', label: 'Start Deep Focus (25m)', type: 'focus_rescue', minutes: 25, icon: 'zap', primary: true },
        { id: 'act_def_rewards', label: 'Check Rewards Store', type: 'navigate', view: 'rewards', icon: 'ticket' }
      ],
      suggestions: [
        "I can't focus today",
        "I keep checking Instagram",
        "Give me a 10-minute challenge",
        "Why is my focus score dropping?",
        "Help me with my squad goal"
      ]
    };
  }
}

export const store = new StateStore();