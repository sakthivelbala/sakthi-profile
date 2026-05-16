import React from 'react';
import resumeData from '../data/resumeData.json';
import { Code, Database, Server, Cloud, Wrench, Layout, Terminal } from 'lucide-react';

const Skills = () => {
  const { technicalSkills } = resumeData;

  const getCategoryTheme = (category) => {
    switch (category) {
      case 'Languages': 
        return { icon: <Code />, color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/30', hoverBorder: 'group-hover:border-blue-400/60' };
      case 'Back-end Architecture': 
        return { icon: <Server />, color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/30', hoverBorder: 'group-hover:border-emerald-400/60' };
      case 'Front-end Ecosystem': 
        return { icon: <Layout />, color: 'text-purple-400', bg: 'bg-purple-400/10', border: 'border-purple-400/30', hoverBorder: 'group-hover:border-purple-400/60' };
      case 'Databases & Caching': 
        return { icon: <Database />, color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/30', hoverBorder: 'group-hover:border-amber-400/60' };
      case 'Cloud & DevOps': 
        return { icon: <Cloud />, color: 'text-sky-400', bg: 'bg-sky-400/10', border: 'border-sky-400/30', hoverBorder: 'group-hover:border-sky-400/60' };
      case 'Testing & Monitoring': 
        return { icon: <Wrench />, color: 'text-rose-400', bg: 'bg-rose-400/10', border: 'border-rose-400/30', hoverBorder: 'group-hover:border-rose-400/60' };
      default: 
        return { icon: <Terminal />, color: 'text-slate-400', bg: 'bg-slate-400/10', border: 'border-slate-400/30', hoverBorder: 'group-hover:border-slate-400/60' };
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <h2 className="text-3xl font-bold flex items-center space-x-3 border-b border-dark-border pb-4">
        <Terminal className="text-accent-green" size={32} />
        <span>System_Capabilities</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        {Object.entries(technicalSkills).map(([category, skills]) => {
          const theme = getCategoryTheme(category);
          return (
            <div key={category} className={`glass-card p-6 md:p-8 space-y-6 transition-all duration-300 group border border-dark-border ${theme.hoverBorder} hover:shadow-lg hover:shadow-${theme.color.split('-')[1]}-500/5`}>
              <div className="flex items-center justify-between border-b border-dark-border/50 pb-4">
                <h3 className="text-xl font-mono font-bold flex items-center space-x-3 text-white">
                  <div className={`p-2 rounded-lg ${theme.bg} ${theme.color}`}>
                    {theme.icon}
                  </div>
                  <span>{category}</span>
                </h3>
                <span className={`font-mono text-xs px-2 py-1 rounded-full ${theme.bg} ${theme.color} border ${theme.border}`}>
                  {skills.length} Nodes
                </span>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, idx) => (
                  <span 
                    key={idx} 
                    className={`font-mono text-sm px-3 py-1.5 rounded-md border transition-all duration-300 hover:-translate-y-0.5 cursor-default
                      ${theme.border} ${theme.color} bg-dark-bg/80 hover:${theme.bg} hover:shadow-[0_0_10px_rgba(0,0,0,0.2)]`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Skills;
