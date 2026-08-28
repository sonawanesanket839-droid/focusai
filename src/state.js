// Centralized reactive state manager for FocusAI with LocalStorage persistence

import { INITIAL_USER, INITIAL_APP_SWITCHES, CHALLENGES_DATA, INITIAL_PROJECTS, BADGES_DATA, WEEKLY_DATA } from './data.js';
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
          text: "Hey Alex! 👋 I'm Zenith, your AI Attention Coach. I've been monitoring your simulated attention patterns today (Focus Score: 72, 27 app switches). How can I support your flow right now?",
          time: 'Just now',
          actions: [
            { id: 'act_rescue', label: 'Start Focus Rescue', type: 'focus_rescue', minutes: 10, icon: 'zap' },
            { id: 'act_challenge', label: '10-Min Challenge', type: 'challenge', challengeId: 'c1', icon: 'brain' }
          ],
          suggestions: [
            "I can't focus today",
            "I keep checking Instagram",
            "Give me a 10-minute challenge",
            "Why is my focus score dropping?",
            "Help me with my project"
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
    this.currentView = 'landing';

    // Timer state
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
      switchCount: 9,
      timeWindowMinutes: 6,
      previousScore: 72
    };

    // 20-min Focus Mode state
    this.focusMode = {
      isActive: false,
      secondsLeft: 20 * 60,
      totalSeconds: 20 * 60,
      blockedAppsCount: 6,
      interceptedAttempts: 0
    };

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

  // Toast notification helper
  addToast(title, message, type = 'info') {
    const id = 'toast_' + Date.now();
    this.toasts.push({ id, title, message, type });
    this.notify();
    setTimeout(() => {
      this.toasts = this.toasts.filter(t => t.id !== id);
      this.notify();
    }, 4000);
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

  // Floating Chat Panel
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
        text: `Hey Alex! ⚡ Zenith here. Focus Score is currently ${this.user.focusScore}/100 with ${this.user.appSwitchesToday} switches. What are we optimizing right now?`,
        time: 'Just now',
        actions: [
          { id: 'act_rescue', label: 'Start Focus Rescue', type: 'focus_rescue', minutes: 10, icon: 'zap' }
        ],
        suggestions: [
          "I can't focus today",
          "I keep checking Instagram",
          "Give me a 10-minute challenge",
          "Why is my focus score dropping?",
          "Help me with my project"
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
    this.timer.title = isRescue ? 'Deep Focus Rescue' : 'Deep Focus';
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
    
    this.addToast('Deep Focus Active', `${this.timer.title} session underway (${this.timer.mode}m).`, 'info');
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

    const xpGain = this.timer.mode >= 25 ? 25 : this.timer.mode >= 15 ? 20 : 15;
    const focusGainMinutes = this.timer.mode;

    this.user.xp += xpGain;
    this.user.todayFocusMinutes += focusGainMinutes;
    this.user.totalFocusMinutes += focusGainMinutes;
    
    const scoreBoost = this.timer.isRescueMode ? 6 : 4;
    this.user.focusScore = Math.min(100, this.user.focusScore + scoreBoost);
    this.triggerScoreAnimation(`+${scoreBoost}`, 'positive');

    this.addToast('Session Complete! 🎉', `+${xpGain} XP earned! Focus Score increased to ${this.user.focusScore}/100.`, 'success');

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

  simulateDistraction() {
    this.intervention.previousScore = this.user.focusScore;
    const targetScore = Math.max(45, this.user.focusScore - 14);
    this.user.focusScore = targetScore;
    this.triggerScoreAnimation('-14', 'negative');
    
    this.intervention.isOpen = true;
    this.intervention.isResetComplete = false;
    this.intervention.switchCount = 9;
    this.intervention.timeWindowMinutes = 6;

    soundEngine.playClick();
    this.addToast('Attention Break Detected ⚠️', '9 app switches detected in 6 minutes. Penalty applied.', 'warning');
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
    this.user.xp += 15;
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

    this.addToast('Focus Mode Shield Active 🛡️', 'Distraction blocking simulated for the next 20 minutes.', 'info');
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
      this.addToast('Focus Mode Complete!', '+25 XP & Focus Score boosted!', 'success');
    }
    this.notify();
  }

  // Challenges
  openChallenge(challengeId) {
    this.activeChallenge = this.challenges.find(c => c.id === challengeId) || null;
    this.isFloatingChatOpen = false;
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
      
      this.user.focusScore = Math.min(100, this.user.focusScore + 3);
      this.triggerScoreAnimation('+3', 'positive');

      this.addToast('Challenge Solved! 🎯', `+${ch.xpReward} XP awarded! Focus Score boosted.`, 'success');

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
    this.addToast('Project Created 🚀', `Squad "${title}" created successfully.`, 'success');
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
      this.addToast('Task Added', `"${taskTitle}" added to ${proj.title}.`, 'info');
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
          this.addToast('Task Completed! ✅', `+15 XP for finishing "${task.title}".`, 'success');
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

  // AI Attention Coach "Zenith" with Contextual Memory & Real App Telemetry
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

    // Natural typing delay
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
    }, 750);
  }

  generateCoachResponse(rawQuery) {
    const query = rawQuery.toLowerCase();
    const { user, projects, chatContext } = this;
    const dustbinProj = projects.find(p => p.id === 'p1') || projects[0];
    const nextTask = dustbinProj ? dustbinProj.tasks.find(t => t.status !== 'completed') : null;
    const taskName = nextTask ? nextTask.title : 'Sprint Review';

    // 1. "I can't focus today"
    if (query.includes("can't focus") || query.includes("cannot focus") || query.includes("struggling") || query.includes("hard to focus")) {
      chatContext.lastTopic = 'focus_rescue';
      return {
        text: `I noticed your Focus Score is ${user.focusScore}, but you've had ${user.appSwitchesToday} app switches today. Let's not force a long session. I'd recommend a 10-minute Focus Rescue to ease into single-task flow.`,
        actions: [
          { id: 'act_rescue_10', label: 'Start Focus Rescue (10m)', type: 'focus_rescue', minutes: 10, icon: 'zap', primary: true },
          { id: 'act_reset_60', label: '60-sec Reset', type: 'breathing', icon: 'wind' }
        ],
        suggestions: [
          "Why is my focus score dropping?",
          "Give me a 10-minute challenge",
          "Help me with my project"
        ]
      };
    }

    // 2. "I keep checking Instagram" / Social media loops
    if (query.includes("instagram") || query.includes("reels") || query.includes("tiktok") || query.includes("scroll") || query.includes("youtube")) {
      chatContext.lastTopic = 'social_loop';
      return {
        text: "That's a context-switching loop. Short-form feeds trigger variable dopamine surges that fragment working memory. Instead of forcing cold-turkey willpower, let's interrupt the neural loop with a brief reset or shield your focus.",
        actions: [
          { id: 'act_reset_5m', label: '5-Min Reset', type: 'breathing', icon: 'wind', primary: true },
          { id: 'act_focus_mode', label: 'Start Focus Mode (20m)', type: 'focus_mode', minutes: 20, icon: 'shield' }
        ],
        suggestions: [
          "Why is my focus score dropping?",
          "I can't focus today",
          "Give me a 10-minute challenge"
        ]
      };
    }

    // 3. Multi-turn memory: "Make it easier" or "Make it harder"
    if (chatContext.lastTopic === 'challenge' && (query.includes("easier") || query.includes("easy") || query.includes("too hard"))) {
      return {
        text: "Got it! Let's dial the cognitive load down. Here is an easy 5-minute visual layout puzzle to gently recharge your attention stamina without mental friction.",
        card: {
          title: "CSS Flexbox Center Mastery",
          difficulty: "Easy",
          time: "5 minutes",
          reward: "+15 XP",
          challengeId: "c2"
        },
        actions: [
          { id: 'act_start_easy_ch', label: 'Start Easy Challenge', type: 'challenge', challengeId: 'c2', icon: 'brain', primary: true }
        ],
        suggestions: [
          "Give me a hard challenge",
          "Help me with my project",
          "Start Focus Rescue"
        ]
      };
    }

    if (chatContext.lastTopic === 'challenge' && (query.includes("harder") || query.includes("hard") || query.includes("expert") || query.includes("too easy"))) {
      return {
        text: "Leveling up! Here is a hard 10-minute algorithmic challenge to test deep matrix logic and intense working memory.",
        card: {
          title: "Fibonacci Sequence Matrix Power",
          difficulty: "Hard",
          time: "10 minutes",
          reward: "+35 XP",
          challengeId: "c6"
        },
        actions: [
          { id: 'act_start_hard_ch', label: 'Start Hard Challenge', type: 'challenge', challengeId: 'c6', icon: 'brain', primary: true }
        ],
        suggestions: [
          "Make it easier",
          "Help me with my project",
          "Start Focus Rescue"
        ]
      };
    }

    // 4. "Give me a 10-minute challenge" / Challenges
    if (query.includes("challenge") || query.includes("drill") || query.includes("quiz") || query.includes("debug")) {
      chatContext.lastTopic = 'challenge';
      return {
        text: "Absolutely. Based on your interest in Engineering & Code, I picked a medium debugging challenge to constructively channel your dopamine.",
        card: {
          title: "10-Minute Debug Challenge",
          subtitle: "Debug This JavaScript Function",
          difficulty: "Medium",
          time: "10 minutes",
          reward: "+20 XP",
          challengeId: "c1"
        },
        actions: [
          { id: 'act_start_ch1', label: 'Start Challenge (+20 XP)', type: 'challenge', challengeId: 'c1', icon: 'brain', primary: true }
        ],
        suggestions: [
          "Make it easier",
          "Make it harder",
          "Help me with my project"
        ]
      };
    }

    // 5. "Why is my focus score dropping?"
    if (query.includes("score dropping") || query.includes("why is my score") || query.includes("focus score") || query.includes("explain score")) {
      chatContext.lastTopic = 'score_analysis';
      return {
        text: `Your score (${user.focusScore}/100) is affected by three simulated behavioral factors today:\n\n• ${user.appSwitchesToday} app switches (heavy penalty)\n• 11-minute longest uninterrupted session (target is 25m)\n• Increased evening interruptions between 7–9 PM\n\nCompleting a 10m Focus Rescue or 60-second breathing reset will actively restore lost points.`,
        actions: [
          { id: 'act_score_rescue', label: 'Start Focus Rescue', type: 'focus_rescue', minutes: 10, icon: 'zap', primary: true },
          { id: 'act_score_reset', label: '60-sec Reset (+14 pts)', type: 'breathing', icon: 'wind' }
        ],
        suggestions: [
          "I can't focus today",
          "I keep checking Instagram",
          "Help me with my project"
        ]
      };
    }

    // 6. "Help me with my project" / Team project tasks
    if (query.includes("project") || query.includes("smart dustbin") || query.includes("squad") || query.includes("team") || query.includes("tasks")) {
      chatContext.lastTopic = 'project';
      return {
        text: `You're collaborating on "${dustbinProj ? dustbinProj.title : 'Smart Dustbin'}" (4 members, 72% complete). Your next unfinished task is "${taskName}". I recommend launching a 25-minute Deep Focus session tied directly to this sprint item.`,
        actions: [
          { id: 'act_proj_focus', label: `Start Project Focus (${taskName})`, type: 'project_focus', projectTitle: dustbinProj ? dustbinProj.title : 'Smart Dustbin', taskTitle: taskName, icon: 'folder-kanban', primary: true }
        ],
        suggestions: [
          "Give me a 10-minute challenge",
          "Why is my focus score dropping?",
          "Start Focus Rescue"
        ]
      };
    }

    // 7. "Analyze my focus" / Attention analysis quick chip
    if (query.includes("analyze") || query.includes("telemetry") || query.includes("stats") || query.includes("report")) {
      chatContext.lastTopic = 'analysis';
      const hours = Math.floor(user.todayFocusMinutes / 60);
      const mins = user.todayFocusMinutes % 60;
      return {
        text: `📊 Attention Intelligence Report (Simulated Demo):\n\n• Focus Score: ${user.focusScore}/100\n• Today's Deep Time: ${hours}h ${mins}m\n• App Switches: ${user.appSwitchesToday} (peak around Instagram/YouTube)\n• Active Streak: ${user.streakDays} Days 🔥\n• Recommendation: A 15-minute rescue block will push your score above 78.`,
        actions: [
          { id: 'act_analyze_rescue', label: 'Start 15m Rescue Sprint', type: 'focus_rescue', minutes: 15, icon: 'zap', primary: true },
          { id: 'act_analyze_dash', label: 'View Dashboard Graphs', type: 'navigate', view: 'dashboard', icon: 'layout-dashboard' }
        ],
        suggestions: [
          "I can't focus today",
          "Give me a 10-minute challenge",
          "Help me with my project"
        ]
      };
    }

    // Default intelligent guidance
    return {
      text: `Focus is a trainable neural muscle, not an inborn trait. With your current Focus Score of ${user.focusScore}/100 and ${user.streakDays}-day streak, a short structured session will quickly lock you into flow. What shall we tackle next?`,
      actions: [
        { id: 'act_def_rescue', label: 'Start Focus Rescue', type: 'focus_rescue', minutes: 10, icon: 'zap', primary: true },
        { id: 'act_def_proj', label: 'Help With My Project', type: 'project_focus', projectTitle: 'Smart Dustbin', taskTitle: 'Mobile App', icon: 'folder-kanban' }
      ],
      suggestions: [
        "I can't focus today",
        "I keep checking Instagram",
        "Give me a 10-minute challenge",
        "Why is my focus score dropping?",
        "Help me with my project"
      ]
    };
  }
}

export const store = new StateStore();