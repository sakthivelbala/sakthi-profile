import React from 'react';
import resumeData from '../data/resumeData.json';
import { GraduationCap, Award, Lightbulb, CheckCircle2, ExternalLink, BookOpen } from 'lucide-react';

const Education = () => {
  const { education, certifications, patents } = resumeData;

  const getCertColor = (name) => {
    if (name.toLowerCase().includes('spring')) return 'text-emerald-400 border-emerald-400/30 bg-emerald-400/5 hover:border-emerald-400/60 hover:shadow-emerald-500/10';
    if (name.toLowerCase().includes('react')) return 'text-cyan-400 border-cyan-400/30 bg-cyan-400/5 hover:border-cyan-400/60 hover:shadow-cyan-500/10';
    return 'text-accent-blue border-accent-blue/30 bg-accent-blue/5 hover:border-accent-blue/60 hover:shadow-accent-blue/10';
  };

  return (
    <div className="space-y-12 animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-dark-border pb-4 gap-4">
        <h2 className="text-3xl font-bold flex items-center space-x-3">
          <BookOpen className="text-accent-blue" size={32} />
          <span>Knowledge_Base</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Education Section */}
        <div className="space-y-6">
          <h3 className="text-xl font-mono font-bold text-white flex items-center space-x-3 border-b border-dark-border/50 pb-3">
            <div className="p-2 bg-accent-blue/10 rounded-lg text-accent-blue">
              <GraduationCap size={20} />
            </div>
            <span>Academic_Degrees</span>
          </h3>
          <div className="space-y-6">
            {education.map((edu, idx) => (
              <div key={idx} className="relative glass-card p-8 border-t-4 border-t-accent-blue hover:shadow-lg hover:shadow-accent-blue/5 transition-all duration-300 group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <GraduationCap size={80} />
                </div>
                <div className="relative z-10 space-y-4">
                  <h4 className="text-2xl font-bold text-white leading-tight">{edu.degree}</h4>
                  <p className="text-accent-blue font-mono font-medium">{edu.institution}</p>
                  
                  <div className="pt-2">
                    <span className="inline-flex items-center space-x-2 px-3 py-1.5 bg-dark-bg border border-dark-border rounded-md text-sm font-mono text-slate-300">
                      <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
                      <span>{edu.timeline}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Patents */}
        <div className="space-y-10">
          <div className="space-y-6">
            <h3 className="text-xl font-mono font-bold text-white flex items-center space-x-3 border-b border-dark-border/50 pb-3">
              <div className="p-2 bg-emerald-400/10 rounded-lg text-emerald-400">
                <Award size={20} />
              </div>
              <span>Certifications</span>
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {certifications.map((cert, idx) => {
                const colorClasses = getCertColor(cert.name);
                return (
                  <a key={idx} href={cert.link} target="_blank" rel="noopener noreferrer" 
                    className={`block glass-card p-5 border transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg ${colorClasses}`}>
                    <div className="flex justify-between items-center gap-4">
                      <div className="flex items-center space-x-3">
                        <CheckCircle2 size={24} className="flex-shrink-0" />
                        <span className="font-bold text-lg text-slate-200 group-hover:text-white transition-colors">{cert.name}</span>
                      </div>
                      <span className="flex items-center space-x-1 text-slate-400 font-mono text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-dark-bg px-2 py-1 rounded border border-dark-border">
                        <span>Verify</span>
                        <ExternalLink size={12} />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-mono font-bold text-white flex items-center space-x-3 border-b border-dark-border/50 pb-3">
              <div className="p-2 bg-yellow-400/10 rounded-lg text-yellow-400">
                <Lightbulb size={20} />
              </div>
              <span>Patents</span>
            </h3>
            <div className="space-y-4">
              {patents.map((patent, idx) => (
                <a key={idx} href={patent.link} target="_blank" rel="noopener noreferrer" 
                  className="block glass-card p-6 border border-yellow-400/30 bg-yellow-400/5 hover:border-yellow-400/60 hover:bg-yellow-400/10 transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg hover:shadow-yellow-500/10">
                  <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4">
                    <div className="space-y-1">
                      <h4 className="font-bold text-white text-lg">System and Method for Advanced Data Processing</h4>
                      <p className="font-mono text-yellow-400 text-sm flex items-center space-x-2">
                        <span>ID: 201841045042</span>
                      </p>
                    </div>
                    <span className="flex items-center space-x-2 text-slate-300 font-mono text-sm bg-dark-bg px-4 py-2 rounded-lg border border-yellow-400/30 group-hover:border-yellow-400 transition-colors whitespace-nowrap">
                      <span>View Document</span>
                      <ExternalLink size={16} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;
