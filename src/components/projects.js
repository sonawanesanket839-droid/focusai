// Collaborative Projects Page Component for Gen Z Squads

export function renderProjectsPage(state) {
  const { projects, user } = state;

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      <!-- Top Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div class="flex items-center space-x-2">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-white">Collaborative Project Hub</h1>
            <span class="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
              Co-Working Squads
            </span>
          </div>
          <p class="text-sm text-slate-400 mt-1">Build real engineering and creative hardware/software with peers. Link focus sessions to task milestones.</p>
        </div>

        <div class="flex items-center space-x-3">
          <button 
            onclick="window.__focusApp.openCreateProjectModal()"
            class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-glow-neon transition-all flex items-center space-x-2"
          >
            <i data-lucide="plus" class="w-4 h-4"></i>
            <span>Create New Project</span>
          </button>
        </div>
      </div>

      <!-- Project Cards Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        ${projects.map(proj => {
          const completedCount = proj.tasks.filter(t => t.status === 'completed').length;
          const totalTasks = proj.tasks.length;

          return `
            <div class="glass-card p-6 sm:p-7 rounded-3xl border border-slate-800 flex flex-col justify-between relative group hover:border-emerald-500/40 transition-all shadow-xl">
              
              <div>
                <!-- Header & Category Badge -->
                <div class="flex items-center justify-between mb-3">
                  <span class="text-xs font-mono px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                    ${proj.category}
                  </span>
                  <div class="flex items-center space-x-2">
                    <span class="text-xs font-mono text-slate-400">${proj.members.length} members</span>
                    <span class="text-xs font-mono font-bold text-emerald-400">${proj.progress}%</span>
                  </div>
                </div>

                <!-- Project Title & Description -->
                <h3 class="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                  ${proj.title}
                </h3>
                <p class="text-xs text-slate-300/90 leading-relaxed mb-6">
                  ${proj.description}
                </p>

                <!-- Progress Bar -->
                <div class="w-full bg-slate-900 h-2 rounded-full mb-6 overflow-hidden border border-slate-800">
                  <div class="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full transition-all duration-500" style="width: ${proj.progress}%"></div>
                </div>

                <!-- Squad Members Row -->
                <div class="flex items-center justify-between pb-4 mb-5 border-b border-slate-800/80">
                  <div class="flex items-center -space-x-2 overflow-hidden">
                    ${proj.members.map(m => `
                      <img 
                        src="${m.avatar}" 
                        alt="${m.name}" 
                        title="${m.name} (${m.role})"
                        class="inline-block w-8 h-8 rounded-full ring-2 ring-[#090A0F] object-cover"
                      />
                    `).join('')}
                  </div>
                  <button 
                    onclick="alert('Invite link copied! Share with your project team.')"
                    class="text-xs font-mono text-emerald-400 hover:text-emerald-300 flex items-center space-x-1"
                  >
                    <i data-lucide="user-plus" class="w-3.5 h-3.5"></i>
                    <span>+ Invite Teammate</span>
                  </button>
                </div>

                <!-- Tasks Section -->
                <div>
                  <div class="flex items-center justify-between text-xs font-mono text-slate-400 mb-3">
                    <span>SPRINT TASKS (${completedCount}/${totalTasks})</span>
                    <button 
                      onclick="window.__focusApp.promptAddTask('${proj.id}')"
                      class="text-cyan-400 hover:text-cyan-300 font-semibold"
                    >
                      + Add Task
                    </button>
                  </div>

                  <div class="space-y-2.5">
                    ${proj.tasks.map(t => {
                      const isDone = t.status === 'completed';
                      const isInProg = t.status === 'in_progress';

                      return `
                        <div class="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                          <div class="flex items-center space-x-2.5">
                            <input 
                              type="checkbox" 
                              ${isDone ? 'checked' : ''}
                              onchange="window.__focusApp.toggleTaskStatus('${proj.id}', '${t.id}')"
                              class="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                            />
                            <span class="${isDone ? 'line-through text-slate-500' : 'text-slate-200 font-medium'}">
                              ${t.title}
                            </span>
                          </div>

                          <div class="flex items-center space-x-2 shrink-0 self-end sm:self-center">
                            <span class="text-[10px] font-mono px-2 py-0.5 rounded ${
                              isDone ? 'bg-emerald-500/10 text-emerald-300' :
                              isInProg ? 'bg-amber-500/10 text-amber-300' :
                              'bg-slate-800 text-slate-400'
                            }">
                              ${isDone ? 'Completed' : isInProg ? 'In Progress' : 'Not Started'}
                            </span>

                            ${!isDone ? `
                              <button 
                                onclick="window.__focusApp.launchTaskFocusSession('${proj.title}', '${t.title}')"
                                title="Launch 25-minute Deep Focus Session for this task"
                                class="px-2.5 py-1 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center space-x-1 font-mono text-[11px]"
                              >
                                <i data-lucide="play" class="w-3 h-3 fill-current"></i>
                                <span>Focus</span>
                              </button>
                            ` : ''}
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>

              </div>

            </div>
          `;
        }).join('')}
      </div>

      <!-- Create Project Modal Container -->
      <div id="createProjectModalContainer"></div>

    </div>
  `;
}

export function renderCreateProjectModalHTML() {
  return `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div class="glass-card max-w-md w-full p-6 sm:p-8 rounded-3xl border border-emerald-500/40 shadow-2xl relative">
        
        <div class="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <h3 class="text-lg font-bold text-white">Create New Co-Working Project</h3>
          <button onclick="document.getElementById('createProjectModalContainer').innerHTML = ''" class="text-slate-400 hover:text-white">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>

        <form onsubmit="event.preventDefault(); window.__focusApp.handleCreateProjectSubmit(this);" class="space-y-4 text-xs">
          <div>
            <label class="block text-slate-300 font-semibold mb-1">Project Name</label>
            <input 
              name="title" 
              required 
              placeholder="e.g. AI-Powered Solar Tracker" 
              class="w-full glass-input px-3.5 py-2.5 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div>
            <label class="block text-slate-300 font-semibold mb-1">Category</label>
            <select name="category" class="w-full glass-input px-3.5 py-2.5 rounded-xl text-slate-100 focus:outline-none">
              <option value="Hardware & AI">Hardware & AI</option>
              <option value="Robotics & Frontend">Robotics & Frontend</option>
              <option value="Fullstack App">Fullstack App</option>
              <option value="Design System">Design System</option>
              <option value="Research & ML">Research & ML</option>
            </select>
          </div>

          <div>
            <label class="block text-slate-300 font-semibold mb-1">Description & Objective</label>
            <textarea 
              name="description" 
              required 
              rows="3" 
              placeholder="Briefly state what your squad is building..."
              class="w-full glass-input px-3.5 py-2.5 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none"
            ></textarea>
          </div>

          <div class="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800">
            <button 
              type="button" 
              onclick="document.getElementById('createProjectModalContainer').innerHTML = ''"
              class="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 font-semibold"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              class="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold uppercase tracking-wider"
            >
              Create Project
            </button>
          </div>
        </form>

      </div>
    </div>
  `;
}
