// Centralized reactive state manager for FocusAI with LocalStorage persistence

import { INITIAL_USER, INITIAL_APP_SWITCHES, CHALLENGES_DATA, INITIAL_PROJECTS, BADGES_DATA, WEEKLY_DATA } from './data.js';
import { soundEngine } from './audio.js';

class StateStore {
  constructor() {
    this.listeners = new Set();
    this.timerInterval = null;
    this.breathingInterval = null;
    this.focusModeInterval = null;
    this.scoreDeltaNotice = null; // { text: '+5', type: 'positive' | 'negative' }
    this.loadState();
  }

  loadState() {
    try {
      const savedUser = localStorage.getItem('focusai_user');
      const savedProjects = localStorage.getItem('focusai_projects');
      const savedCompletedChallenges = localStorage.getItem('focusai_completed_challenges');
      const savedChat = localStorage.getItem('focusai_chat');

      this.user = savedUser ? JSON.parse(savedUser) : { ...INITIAL_USER };
      this.projects = savedProjects ? JSON.parse(savedProjects) : INITIAL_PROJECTS;
      this.completedChallengeIds = savedCompletedChallenges ? JSON.parse(savedCompletedChallenges) : ['c2'];
      this.chatHistory = savedChat ? JSON.parse(savedChat) : [
        {
          id: 'm1',
          sender: 'coach',
          text: "Hey Alex! 👋 I'm Zenith, your AI Attention Coach. I've noticed you get distracted around 7–9 PM by short-form feeds. How can we lock in deep work today?",
          time: 'Just now',
          suggestions: [
            "I can't focus today",
            "I keep checking Instagram",
            "Give me a 10 minute challenge",
            "How to stop multitasking?"
          ]
        }
      ];
    } catch (e) {
      this.user = { ...INITIAL_USER };
      this.projects = INITIAL_PROJECTS;
      this.completedChallengeIds = ['c2'];
      this.chatHistory = [];
    }

    this.appSwitches = [...INITIAL_APP_SWITCHES];
    this.weeklyData = { ...WEEKLY_DATA };
    this.challenges = [...CHALLENGES_DATA];
    this.badges = [...BADGES_DATA];

    // Current screen navigation
    this.currentView = 'landing'; // landing | dashboard | focus | challenges | projects | coach | profile

    // Timer state
    this.timer = {
      mode: 25, // minutes (25, 15, 10, 50)
      title: 'Deep Focus',
      subtitle: 'Stay with one task. No switching.',
      isRescueMode: false,
      secondsLeft: 25 * 60,
      totalSeconds: 25 * 60,
      status: 'idle', // idle | running | paused | completed
      activeTaskId: null,
      activeProjectTitle: null,
      soundtrack: 'none', // none | binaural | rain | synth
      volume: 0.5
    };

    // Intervention Modal state
    this.intervention = {
      isOpen: false,
      isBreathingModalOpen: false,
      breathingTimeLeft: 60,
      breathCount: 1, // 1 of 3
      breathingPhase: 'Inhale slowly (4s)',
      isResetComplete: false,
      switchCount: 9,
      timeWindowMinutes: 6,
      previousScore: 72
    };

    // 20-min Focus Mode state (simulated blocking)
    this.focusMode = {
      isActive: false,
      secondsLeft: 20 * 60,
      totalSeconds: 20 * 60,
      blockedAppsCount: 6,
      interceptedAttempts: 0
    };

    // Active Challenge Modal
    this.activeChallenge = null;
  }

  saveState() {
    try {
      localStorage.setItem('focusai_user', JSON.stringify(this.user));
      localStorage.setItem('focusai_projects', JSON.stringify(this.projects));
      localStorage.setItem('focusai_completed_challenges', JSON.stringify(this.completedChallengeIds));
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

  // Focus Timer Actions
  setTimerMode(minutes, taskTitle = null, isRescue = false) {
    this.pauseTimer();
    this.timer.mode = minutes;
    this.timer.totalSeconds = minutes * 60;
    this.timer.secondsLeft = minutes * 60;
    this.timer.status = 'idle';
    this.timer.isRescueMode = isRescue;
    this.timer.title = isRescue ? 'Deep Focus Rescue' : 'Deep Focus';
    this.timer.subtitle = 'Stay with one task. No switching.';
    this.timer.activeProjectTitle = taskTitle || null;
    this.notify();
  }

  startTimer() {
    if (this.timer.status === 'running') return;
    this.timer.status = 'running';

    // Start audio if chosen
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

    // Reward XP and boost Focus Score
    const xpGain = this.timer.mode >= 25 ? 25 : this.timer.mode >= 15 ? 20 : 15;
    const focusGainMinutes = this.timer.mode;

    this.user.xp += xpGain;
    this.user.todayFocusMinutes += focusGainMinutes;
    this.user.totalFocusMinutes += focusGainMinutes;
    
    // Focus score positive adjustment
    const scoreBoost = this.timer.isRescueMode ? 6 : 4;
    this.user.focusScore = Math.min(100, this.user.focusScore + scoreBoost);
    this.triggerScoreAnimation(`+${scoreBoost}`, 'positive');

    // Trigger celebratory confetti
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

  // Smart Distraction Simulation Demo Flow
  simulateDistraction() {
    this.intervention.previousScore = this.user.focusScore;
    // Animate score dropping temporarily from 72 to 58 (or drop 14 points)
    const targetScore = Math.max(45, this.user.focusScore - 14);
    this.user.focusScore = targetScore;
    this.triggerScoreAnimation('-14', 'negative');
    
    this.intervention.isOpen = true;
    this.intervention.isResetComplete = false;
    this.intervention.switchCount = 9;
    this.intervention.timeWindowMinutes = 6;

    soundEngine.playClick();
    this.notify();
  }

  dismissIntervention() {
    this.intervention.isOpen = false;
    this.notify();
  }

  // 1. 60-second Reset (Breathing Guide)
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
        cycleSec = (cycleSec + 1) % 20; // 20-sec full breath cycle (3 breaths in 60s)
        
        // Calculate breath index (1, 2, 3 of 3)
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

    // Restore Focus Score back toward its previous value (e.g. from 58 back to 72)
    const restoreAmount = 14;
    this.user.focusScore = Math.min(100, this.user.focusScore + restoreAmount);
    this.user.xp += 15;
    this.triggerScoreAnimation(`+${restoreAmount}`, 'positive');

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

  // 2. 10-min / 15-min Focus Challenge (Deep Focus Rescue)
  startFocusRescue(minutes = 15) {
    this.dismissIntervention();
    this.setTimerMode(minutes, 'Focus Rescue Sprint', true);
    this.navigate('focus');
    this.startTimer();
  }

  // 3. 20-min Focus Mode (Simulated distraction blocking)
  activateFocusMode(minutes = 20) {
    this.dismissIntervention();
    this.focusMode.isActive = true;
    this.focusMode.totalSeconds = minutes * 60;
    this.focusMode.secondsLeft = minutes * 60;
    this.focusMode.interceptedAttempts = 0;
    soundEngine.playCompletionChime();

    if (this.focusModeInterval) clearInterval(this.focusModeInterval);
    this.focusModeInterval = setInterval(() => {
      if (this.focusMode.secondsLeft > 0) {
        this.focusMode.secondsLeft--;
        // Periodically simulate blocking an intrusive app switch attempt
        if (this.focusMode.secondsLeft % 45 === 0) {
          this.focusMode.interceptedAttempts++;
        }
        this.notify();
      } else {
        this.exitFocusMode(true);
      }
    }, 1000);

    this.notify();
  }

  exitFocusMode(completed = false) {
    if (this.focusModeInterval) {
      clearInterval(this.focusModeInterval);
      this.focusModeInterval = null;
    }
    this.focusMode.isActive = false;
    if (completed) {
      this.user.xp += 25;
      this.user.focusScore = Math.min(100, this.user.focusScore + 8);
      this.triggerScoreAnimation('+8', 'positive');
      soundEngine.playCompletionChime();
    }
    this.notify();
  }

  // Challenges
  openChallenge(challengeId) {
    this.activeChallenge = this.challenges.find(c => c.id === challengeId) || null;
    this.notify();
  }

  closeChallenge() {
    this.activeChallenge = null;
    this.notify();
  }

  completeChallenge(challengeId) {
    const ch = this.challenges.find(c => c.id === challengeId);
    if (ch && !this.completedChallengeIds.includes(challengeId)) {
      this.completedChallengeIds.push(challengeId);
      this.user.xp += ch.xpReward;
      this.user.completedChallengesCount++;
      
      // Dynamic score improvement
      this.user.focusScore = Math.min(100, this.user.focusScore + 3);
      this.triggerScoreAnimation('+3', 'positive');

      soundEngine.playCompletionChime();
      if (window.confetti) {
        window.confetti({
          particleCount: 60,
          spread: 60,
          origin: { y: 0.7 }
        });
      }
    }
    this.activeChallenge = null;
    this.notify();
  }

  // Projects
  createProject(title, description, category) {
    const newProj = {
      id: 'p_' + Date.now(),
      title,
      description,
      category: category || 'Engineering',
      progress: 0,
      members: [
        { name: this.user.name, avatar: this.user.avatar, role: 'Creator' }
      ],
      tasks: [
        { id: 't_' + Date.now(), title: 'Kickoff and initial focus sprint', status: 'in_progress', assignedTo: this.user.name, focusMinutesSpent: 0 }
      ]
    };
    this.projects.unshift(newProj);
    this.user.activeProjectsCount = this.projects.length;
    this.notify();
  }

  addTaskToProject(projectId, taskTitle, assignedTo = 'Alex Rivera') {
    const proj = this.projects.find(p => p.id === projectId);
    if (proj) {
      proj.tasks.push({
        id: 't_' + Date.now(),
        title: taskTitle,
        status: 'not_started',
        assignedTo: assignedTo,
        focusMinutesSpent: 0
      });
      this.recalculateProjectProgress(proj);
      this.notify();
    }
  }

  toggleTaskStatus(projectId, taskId) {
    const proj = this.projects.find(p => p.id === projectId);
    if (proj) {
      const task = proj.tasks.find(t => t.id === taskId);
      if (task) {
        if (task.status === 'completed') task.status = 'in_progress';
        else if (task.status === 'in_progress') {
          task.status = 'completed';
          this.user.xp += 15;
          this.user.focusScore = Math.min(100, this.user.focusScore + 2);
          this.triggerScoreAnimation('+2', 'positive');
          soundEngine.playCompletionChime();
        } else task.status = 'in_progress';
        
        this.recalculateProjectProgress(proj);
        this.notify();
      }
    }
  }

  recalculateProjectProgress(proj) {
    if (!proj.tasks || proj.tasks.length === 0) {
      proj.progress = 0;
      return;
    }
    const completed = proj.tasks.filter(t => t.status === 'completed').length;
    proj.progress = Math.round((completed / proj.tasks.length) * 100);
  }

  // AI Coach interaction
  sendCoachMessage(userText) {
    if (!userText.trim()) return;

    const userMsg = {
      id: 'm_' + Date.now(),
      sender: 'user',
      text: userText.trim(),
      time: 'Just now'
    };

    this.chatHistory.push(userMsg);
    this.notify();

    // Generate intelligent simulated response
    setTimeout(() => {
      const reply = this.generateCoachResponse(userText);
      this.chatHistory.push({
        id: 'm_' + Date.now(),
        sender: 'coach',
        text: reply.text,
        time: 'Just now',
        suggestions: reply.suggestions || []
      });
      soundEngine.playClick();
      this.notify();
    }, 600);
  }

  generateCoachResponse(query) {
    const lower = query.toLowerCase();

    if (lower.includes("can't focus") || lower.includes("struggling") || lower.includes("tired")) {
      return {
        text: "I hear you! Brain fog happens when dopamine receptors are overwhelmed by high-velocity context switching. 🧘‍♂️ Let's do a 60-second breathing reset or launch a 15-minute Deep Focus Rescue right now.",
        suggestions: ["Try 60-sec Reset", "Start Focus Rescue", "Give me a 10 min challenge"]
      };
    }

    if (lower.includes("instagram") || lower.includes("reels") || lower.includes("tiktok") || lower.includes("scroll")) {
      return {
        text: "Instagram reels trigger high-frequency dopamine bursts that fragment sustained attention. 📵 Let's activate 20-min Focus Mode to shield your working memory and lock in your study sprint!",
        suggestions: ["Activate 20-min Focus Mode", "Simulate distraction check", "Try 60-sec Reset"]
      };
    }

    if (lower.includes("challenge") || lower.includes("drill") || lower.includes("game")) {
      return {
        text: "Challenge time! 🎯 Head over to the Challenges tab to tackle 'Debug This JavaScript Function' or 'Ultrasonic Sensor Thresholding'. Completing one will boost your dopamine constructively (+20 XP) and increase your Focus Score.",
        suggestions: ["Go to Challenges tab", "I want a coding challenge", "I want a design puzzle"]
      };
    }

    if (lower.includes("multitask") || lower.includes("switch") || lower.includes("tabs")) {
      return {
        text: "Every app switch imposes a cognitive switching penalty that drains up to 40% of working memory. ⚡ FocusAI's Attention Intelligence helps you train the single-tasking muscle.",
        suggestions: ["Start 25m Deep Focus", "Show my app switch stats", "Try 60-sec Reset"]
      };
    }

    return {
      text: "Focus is a trainable muscle, not an inborn personality trait. Every deep session and smart intervention you complete builds prefrontal cortex stamina. What goal are we conquering next?",
      suggestions: ["Start Focus Session", "Check Project Tasks", "Review Focus Score"]
    };
  }
}

export const store = new StateStore();
