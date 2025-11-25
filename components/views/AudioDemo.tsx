import React from 'react';
import { Terminal, Globe, PenTool, Database } from 'lucide-react';

const SkillsView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="border-b border-slate-700 pb-4">
        <h2 className="text-3xl font-bold text-white">Skills & Tools</h2>
        <p className="text-slate-400 mt-2">
          Technical proficiency and language capabilities.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Technical Skills */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400">
              <Terminal size={24} />
            </div>
            <h3 className="text-xl font-bold text-white">Technical Stack</h3>
          </div>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Data & Analysis</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-900 border border-slate-600 rounded-full text-sm text-slate-200">Python</span>
                <span className="px-3 py-1 bg-slate-900 border border-slate-600 rounded-full text-sm text-slate-200">R Language</span>
                <span className="px-3 py-1 bg-slate-900 border border-slate-600 rounded-full text-sm text-slate-200">SPSS</span>
                <span className="px-3 py-1 bg-slate-900 border border-slate-600 rounded-full text-sm text-slate-200">SQL</span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Spatial & Planning</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-900 border border-slate-600 rounded-full text-sm text-slate-200">ArcGIS</span>
                <span className="px-3 py-1 bg-slate-900 border border-slate-600 rounded-full text-sm text-slate-200">CAD</span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Design & Office</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-900 border border-slate-600 rounded-full text-sm text-slate-200">Microsoft Office Suite</span>
                <span className="px-3 py-1 bg-slate-900 border border-slate-600 rounded-full text-sm text-slate-200">Adobe Photoshop</span>
                <span className="px-3 py-1 bg-slate-900 border border-slate-600 rounded-full text-sm text-slate-200">Adobe Premiere</span>
                <span className="px-3 py-1 bg-slate-900 border border-slate-600 rounded-full text-sm text-slate-200">Figma</span>
                <span className="px-3 py-1 bg-slate-900 border border-slate-600 rounded-full text-sm text-slate-200">Jianying (CapCut)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Languages & Soft Skills */}
        <div className="space-y-6">
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-green-500/20 p-2 rounded-lg text-green-400">
                <Globe size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Languages</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex justify-between items-center border-b border-slate-700 pb-2">
                <span className="text-slate-200 font-medium">Chinese</span>
                <span className="text-slate-400 text-sm">Native</span>
              </li>
              <li className="flex justify-between items-center border-b border-slate-700 pb-2">
                <span className="text-slate-200 font-medium">English</span>
                <div className="text-right">
                  <span className="text-slate-400 text-sm block">IELTS 6.5</span>
                  <span className="text-slate-500 text-xs block">CET-6</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-900/50 to-slate-900 rounded-xl border border-blue-500/30 p-6">
            <h3 className="text-lg font-bold text-white mb-4">Core Strengths</h3>
            <ul className="space-y-3">
               <li className="flex items-start gap-2 text-sm text-slate-300">
                 <span className="text-blue-400">✓</span> 
                 Strong organizational & coordination skills
               </li>
               <li className="flex items-start gap-2 text-sm text-slate-300">
                 <span className="text-blue-400">✓</span> 
                 Data-driven decision making
               </li>
               <li className="flex items-start gap-2 text-sm text-slate-300">
                 <span className="text-blue-400">✓</span> 
                 Cross-departmental collaboration
               </li>
               <li className="flex items-start gap-2 text-sm text-slate-300">
                 <span className="text-blue-400">✓</span> 
                 Strategic policy interpretation
               </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsView;