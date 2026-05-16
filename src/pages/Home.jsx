import React from 'react';
import resumeData from '../data/resumeData.json';
import { Terminal, Download, ExternalLink, ShieldCheck, Cpu, Server, Cloud, GitMerge, Database } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import { calculateYearsOfExperience } from '../utils/dateUtils';

const Home = () => {
  const { personal, links, summary, metrics, coreCompetencies } = resumeData;
  const yearsExp = calculateYearsOfExperience(personal.careerStartDate);

  const getCompetencyIcon = (title) => {
    switch(title) {
      case 'Distributed Systems': return <Server className="text-accent-blue" size={28} />;
      case 'Cloud Infrastructure': return <Cloud className="text-sky-400" size={28} />;
      case 'CI/CD Automation': return <GitMerge className="text-purple-400" size={28} />;
      case 'Database Optimization': return <Database className="text-yellow-400" size={28} />;
      default: return <ShieldCheck className="text-accent-green" size={28} />;
    }
  };

  return (
    <div className="space-y-16 animate-fade-in pb-12">
      {/* Premium Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-dark-border bg-gradient-to-br from-dark-card to-dark-bg p-8 md:p-12 lg:p-16 shadow-[0_0_50px_rgba(0,0,0,0.3)] group">
        {/* Abstract Glowing Orbs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-accent-blue/20 rounded-full blur-3xl pointer-events-none group-hover:bg-accent-blue/30 transition-colors duration-700" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-accent-green/10 rounded-full blur-3xl pointer-events-none group-hover:bg-accent-green/20 transition-colors duration-700" />
        
        {/* Subtle dot matrix background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Left Content Column */}
          <div className="w-full lg:w-2/3 space-y-8">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-dark-bg/80 backdrop-blur-sm border border-accent-green/30 rounded-full font-mono text-xs text-accent-green shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              <span className="w-2.5 h-2.5 rounded-full bg-accent-green animate-pulse" />
              <span className="uppercase tracking-wider font-semibold">Available for Remote Opportunities</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white drop-shadow-xl">
                Hi, I'm <br className="hidden md:block lg:hidden" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-cyan-400 to-accent-green">
                  {personal.name}
                </span>
              </h1>
              <h2 className="text-2xl md:text-3xl text-slate-400 font-mono flex items-center space-x-3">
                <span className="text-accent-blue font-bold">&gt;</span>
                <span>{personal.title}</span>
              </h2>
            </div>
            
            <div className="text-lg text-slate-300 max-w-2xl leading-relaxed space-y-4 border-l-4 border-accent-blue/30 pl-6 py-2">
              {summary.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to={ROUTES.EXPERIENCE} className="px-6 py-3.5 bg-gradient-to-r from-accent-blue to-cyan-600 hover:from-cyan-500 hover:to-accent-blue text-white rounded-xl font-bold transition-all duration-300 flex items-center space-x-2 shadow-lg shadow-accent-blue/20 hover:shadow-cyan-500/40 hover:-translate-y-1">
                <span>View Execution History</span>
                <Terminal size={18} />
              </Link>
              <Link to={ROUTES.PROJECTS} className="px-6 py-3.5 bg-dark-bg/50 backdrop-blur-md border border-dark-border hover:border-accent-blue/50 text-slate-200 hover:text-white rounded-xl font-medium transition-all duration-300 flex items-center space-x-2 hover:bg-dark-card hover:-translate-y-1 hover:shadow-lg">
                <span>Architecture & Projects</span>
              </Link>
            </div>
            
            <div className="flex items-center space-x-4 pt-6 border-t border-dark-border/50">
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="p-3 bg-dark-bg border border-dark-border rounded-full text-slate-400 hover:text-white hover:border-slate-500 hover:bg-slate-800 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg" title="GitHub">
                <FaGithub size={22} />
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-dark-bg border border-dark-border rounded-full text-slate-400 hover:text-[#0A66C2] hover:border-[#0A66C2] hover:bg-[#0A66C2]/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg" title="LinkedIn">
                <FaLinkedin size={22} />
              </a>
              <a href={links.website} target="_blank" rel="noopener noreferrer" className="p-3 bg-dark-bg border border-dark-border rounded-full text-slate-400 hover:text-accent-green hover:border-accent-green hover:bg-accent-green/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg" title="Portfolio">
                <ExternalLink size={22} />
              </a>
              <Link to={ROUTES.RESUME} className="ml-2 flex items-center space-x-2 text-sm font-mono text-slate-400 hover:text-accent-green transition-colors">
                <Download size={16} />
                <span className="underline decoration-dark-border hover:decoration-accent-green underline-offset-4">Download PDF</span>
              </Link>
            </div>
          </div>

          {/* Right Decorative Column */}
          <div className="hidden lg:flex w-full lg:w-1/3 justify-center items-center relative perspective-1000">
             <div className="relative w-72 h-72 xl:w-80 xl:h-80 group-hover:scale-105 transition-transform duration-700 ease-out">
               {/* Underglow */}
               <div className="absolute inset-0 bg-gradient-to-tr from-accent-blue to-accent-green rounded-full opacity-30 blur-3xl animate-pulse"></div>
               
               {/* Avatar Image */}
               <div className="relative w-full h-full rounded-full border-4 border-dark-border/80 overflow-hidden shadow-[0_0_40px_rgba(59,130,246,0.3)] transform rotate-2 hover:rotate-0 transition-transform duration-500 bg-dark-bg z-10 group-hover:border-accent-blue/50">
                 <img 
                    src="/assets/sakthi_avatar.png" 
                    alt="Sakthivel Balakrishnan 3D Avatar" 
                    className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-700 ease-out"
                 />
                 {/* Inner ring overlay */}
                 <div className="absolute inset-0 rounded-full border-2 border-white/10 pointer-events-none"></div>
               </div>
             </div>
          </div>

        </div>
      </section>

      {/* Dynamic Metrics Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-6 flex flex-col items-center justify-center text-center space-y-2 border-t-4 border-t-accent-blue">
          <span className="text-4xl font-bold text-white">{yearsExp}+</span>
          <span className="text-sm font-mono text-slate-400 uppercase">Years Experience</span>
        </div>
        {metrics.map((metric, idx) => (
          <div key={idx} className="glass-card p-6 flex flex-col items-center justify-center text-center space-y-2 border-t-4 border-t-accent-green">
            <span className="text-4xl font-bold text-white">{metric.value}</span>
            <span className="text-sm font-mono text-slate-400 uppercase">{metric.label}</span>
          </div>
        ))}
      </section>

      {/* Core Competencies */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold flex items-center space-x-2 border-b border-dark-border pb-4">
          <ShieldCheck size={28} className="text-accent-green" />
          <span>Core_Competencies</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {coreCompetencies.map((comp, index) => (
            <div key={index} className="glass-card p-6 hover:border-accent-blue/50 transition-all duration-300 group">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-dark-bg rounded-lg border border-dark-border group-hover:border-accent-blue/50 transition-colors">
                  {getCompetencyIcon(comp.title)}
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-white font-sans">{comp.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {comp.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
