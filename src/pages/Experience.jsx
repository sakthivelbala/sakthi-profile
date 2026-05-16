import React from 'react';
import resumeData from '../data/resumeData.json';
import { Briefcase, Calendar, MapPin, ChevronRight, Trophy, Network } from 'lucide-react';

const Experience = () => {
  const { experience } = resumeData;

  const getCompanyTheme = (companyName) => {
    const name = companyName.toLowerCase();
    if (name.includes('freyr')) return { color: 'text-emerald-400', border: 'border-emerald-400', bg: 'bg-emerald-400/10', glow: 'shadow-emerald-500/20' };
    if (name.includes('wayfair')) return { color: 'text-purple-400', border: 'border-purple-400', bg: 'bg-purple-400/10', glow: 'shadow-purple-500/20' };
    if (name.includes('walmart')) return { color: 'text-blue-400', border: 'border-blue-400', bg: 'bg-blue-400/10', glow: 'shadow-blue-500/20' };
    if (name.includes('nielsen')) return { color: 'text-cyan-400', border: 'border-cyan-400', bg: 'bg-cyan-400/10', glow: 'shadow-cyan-500/20' };
    return { color: 'text-amber-400', border: 'border-amber-400', bg: 'bg-amber-400/10', glow: 'shadow-amber-500/20' };
  };

  return (
    <div className="space-y-12 animate-fade-in pb-12">
      <h2 className="text-3xl font-bold flex items-center space-x-3 border-b border-dark-border pb-4">
        <Briefcase className="text-accent-blue" size={32} />
        <span>Execution_History</span>
      </h2>

      <div className="relative border-l-2 border-dark-border/50 ml-4 md:ml-6 space-y-12">
        {experience.map((job, idx) => {
          const theme = getCompanyTheme(job.company);
          
          return (
            <div key={job.id} className="relative pl-8 md:pl-12 group">
              {/* Timeline Node */}
              <div className={`absolute -left-[9px] top-6 w-4 h-4 rounded-full border-2 bg-dark-bg transition-all duration-300 ${theme.border} group-hover:bg-opacity-100 group-hover:scale-125 group-hover:shadow-[0_0_15px_currentColor] ${theme.color} z-20`} style={{ backgroundColor: 'var(--tw-bg-opacity)' }} />

              <div className={`relative glass-card p-6 md:p-8 border-l-4 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl overflow-hidden ${theme.border} ${theme.glow}`}>
                {/* Background Watermark */}
                <div className="absolute -right-10 -top-10 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 pointer-events-none transform group-hover:scale-110">
                  <Network size={200} />
                </div>
                
                <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-dark-border/50 pb-6">
                  <div className="space-y-2">
                    <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{job.role}</h3>
                    <h4 className={`text-xl font-mono ${theme.color}`}>{job.company}</h4>
                  </div>
                  <div className="flex flex-col space-y-2 text-sm font-mono">
                    <div className="flex items-center space-x-2 text-slate-300 bg-dark-bg px-3 py-1.5 rounded-lg border border-dark-border">
                      <Calendar size={14} className={theme.color} />
                      <span>{job.tenure}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-400 px-3 py-1.5">
                      <MapPin size={14} />
                      <span>{job.location}</span>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 pt-6 space-y-8">
                  {/* Responsibilities */}
                  <div className="space-y-4">
                    <h5 className="text-sm font-mono text-slate-400 uppercase tracking-widest">Key Architecture & Duties</h5>
                    <ul className="space-y-3">
                      {job.responsibilities.map((resp, i) => (
                        <li key={i} className="flex items-start text-slate-300 leading-relaxed group/item">
                          <span className={`mr-3 mt-1.5 flex-shrink-0 transition-transform group-hover/item:translate-x-1 ${theme.color}`}>
                            <ChevronRight size={16} />
                          </span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Achievements - Styled as a distinct sub-box */}
                  {job.achievements && job.achievements.length > 0 && (
                    <div className={`p-5 rounded-xl border transition-colors duration-300 ${theme.bg} ${theme.border.replace('border-', 'border-').concat('/30')} group-hover:${theme.border.replace('border-', 'border-').concat('/50')}`}>
                      <h5 className={`text-sm font-mono uppercase tracking-widest flex items-center space-x-2 mb-4 ${theme.color}`}>
                        <Trophy size={16} />
                        <span>Major Milestones Delivered</span>
                      </h5>
                      <ul className="space-y-3">
                        {job.achievements.map((ach, i) => (
                          <li key={i} className="flex items-start text-slate-200 leading-relaxed">
                            <span className={`mr-3 mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 opacity-70 ${theme.color.replace('text-', 'bg-')}`} />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Experience;
