import React, { useState } from 'react';
import resumeData from '../data/resumeData.json';
import { Layers, Server, Activity, ChevronRight, Code2, AppWindow, Shield, Globe, Cpu, Database } from 'lucide-react';

const Projects = () => {
  const { projects } = resumeData;
  const [activeProject, setActiveProject] = useState(projects[0]);

  const getCompanyTheme = (companyName) => {
    const name = companyName.toLowerCase();
    if (name.includes('freyr')) return { color: 'text-emerald-400', border: 'border-emerald-400', bg: 'bg-emerald-400/10', glow: 'shadow-emerald-500/20', from: 'from-emerald-400/20' };
    if (name.includes('wayfair')) return { color: 'text-purple-400', border: 'border-purple-400', bg: 'bg-purple-400/10', glow: 'shadow-purple-500/20', from: 'from-purple-400/20' };
    if (name.includes('walmart')) return { color: 'text-blue-400', border: 'border-blue-400', bg: 'bg-blue-400/10', glow: 'shadow-blue-500/20', from: 'from-blue-400/20' };
    if (name.includes('nielsen')) return { color: 'text-cyan-400', border: 'border-cyan-400', bg: 'bg-cyan-400/10', glow: 'shadow-cyan-500/20', from: 'from-cyan-400/20' };
    return { color: 'text-amber-400', border: 'border-amber-400', bg: 'bg-amber-400/10', glow: 'shadow-amber-500/20', from: 'from-amber-400/20' };
  };

  const getProjectIcon = (projectName) => {
    const name = projectName.toLowerCase();
    if (name.includes('security') || name.includes('audit')) return <Shield size={18} />;
    if (name.includes('platform') || name.includes('network')) return <Server size={18} />;
    if (name.includes('online') || name.includes('web')) return <Globe size={18} />;
    if (name.includes('batch') || name.includes('processor')) return <Cpu size={18} />;
    if (name.includes('data') || name.includes('purchase')) return <Database size={18} />;
    return <AppWindow size={18} />;
  };

  const activeTheme = getCompanyTheme(activeProject.company);

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-dark-border pb-4 gap-4">
        <h2 className="text-3xl font-bold flex items-center space-x-3">
          <Layers className="text-accent-blue" size={32} />
          <span>Architecture Showcase</span>
        </h2>
        <span className="font-mono text-sm text-slate-400 bg-dark-bg px-3 py-1 rounded border border-dark-border">
          {projects.length} Systems Deployed
        </span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start relative">
        {/* Master List (Sidebar) */}
        <div className="w-full lg:w-1/3 space-y-2 lg:sticky lg:top-24 max-h-[60vh] lg:max-h-[80vh] overflow-y-auto no-scrollbar pr-2 border-r border-dark-border/50">
          {projects.map((project) => {
            const isActive = activeProject.id === project.id;
            const theme = getCompanyTheme(project.company);
            const ProjectIcon = getProjectIcon(project.name);
            
            return (
              <button
                key={project.id}
                onClick={() => setActiveProject(project)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between group ${
                  isActive 
                  ? `bg-dark-card ${theme.border} ${theme.glow}` 
                  : `bg-transparent border-transparent hover:${theme.bg} hover:border-dark-border`
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`mt-0.5 p-2 rounded-lg ${isActive ? theme.bg : 'bg-dark-bg group-hover:bg-dark-card transition-colors'} ${theme.color}`}>
                    {ProjectIcon}
                  </div>
                  <div className="space-y-1">
                    <h4 className={`font-bold transition-colors ${isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                      {project.name}
                    </h4>
                    <p className={`font-mono text-xs ${isActive ? theme.color : 'text-slate-500'}`}>
                      {project.company}
                    </p>
                  </div>
                </div>
                {isActive && <ChevronRight size={18} className={theme.color} />}
              </button>
            );
          })}
        </div>

        {/* Detail View (Main Content) */}
        <div className={`w-full lg:w-2/3 glass-card p-6 md:p-10 min-h-[500px] animate-fade-in relative overflow-hidden transition-all duration-500 border-t-4 ${activeTheme.border.replace('border-', 'border-t-')}`}>
          {/* Dynamic Background Accent */}
          <div className={`absolute -right-32 -top-32 w-96 h-96 rounded-full blur-3xl pointer-events-none transition-all duration-1000 bg-gradient-to-br ${activeTheme.from} to-transparent`} />
          <div className="absolute -right-10 -bottom-10 opacity-[0.02] pointer-events-none">
             <Layers size={300} />
          </div>
          
          <div className="relative z-10 space-y-8">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-dark-bg border border-dark-border rounded-lg font-mono text-xs mb-2">
                 <span className={`w-2 h-2 rounded-full ${activeTheme.color.replace('text-', 'bg-')} animate-pulse`} />
                 <span className="text-slate-300">Active Node</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{activeProject.name}</h3>
              <p className={`text-lg font-mono flex items-center space-x-2 ${activeTheme.color}`}>
                <span>{activeProject.company}</span>
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-mono text-slate-400 uppercase tracking-widest flex items-center space-x-2 border-b border-dark-border/50 pb-2">
                <Server size={16} />
                <span>System Architecture & Implementation</span>
              </h4>
              <p className="text-slate-300 leading-relaxed text-lg">
                {activeProject.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className={`space-y-4 p-5 rounded-xl border transition-colors duration-500 ${activeTheme.bg} ${activeTheme.border.replace('border-', 'border-').concat('/30')}`}>
                <h4 className={`text-sm font-mono uppercase tracking-widest flex items-center space-x-2 ${activeTheme.color}`}>
                  <Activity size={16} />
                  <span>Business Impact</span>
                </h4>
                <p className="text-slate-200">
                  {activeProject.impact}
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-mono text-slate-400 uppercase tracking-widest flex items-center space-x-2">
                  <Code2 size={16} />
                  <span>Technology Stack</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech, i) => (
                    <span key={i} className={`font-mono text-xs px-3 py-1.5 rounded-md border ${activeTheme.border.replace('border-', 'border-').concat('/30')} ${activeTheme.color} bg-dark-bg/80`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
