import React from 'react';
import { ArrowRight, Award, Target, Users, BarChart3 } from 'lucide-react';
import { AppView } from '../../types';

interface IntroViewProps {
  onStart: () => void;
}

const IntroView: React.FC<IntroViewProps> = ({ onStart }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 py-4">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center gap-8 border-b border-slate-800 pb-12">
        <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-slate-800 border-4 border-slate-700 overflow-hidden flex items-center justify-center shrink-0">
           {/* Placeholder for Headshot */}
           <span className="text-4xl font-bold text-slate-600">SY</span>
        </div>
        <div className="text-center md:text-left space-y-4">
          <h1 className="text-5xl font-extrabold text-white tracking-tight">
            石悦 <span className="text-slate-500 text-3xl font-light">Shi Yue</span>
          </h1>
          <p className="text-xl text-blue-400 font-medium">
             Master of Housing Management, HKU | Urban Studies | Land Resource Management
          </p>
          <p className="text-slate-400 max-w-2xl leading-relaxed">
            Communist Party Member with a strong background in urban planning, data analysis, and project execution. 
            Experienced in consulting, policy research, and strategic coordination.
          </p>
          <div className="flex justify-center md:justify-start pt-2">
            <button 
              onClick={onStart}
              className="bg-white text-slate-900 hover:bg-slate-200 px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2"
            >
              View Full Experience <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Core Competencies */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Target className="text-blue-500" /> Core Competencies
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-blue-500/50 transition-colors">
            <div className="bg-blue-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Award className="text-blue-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Planning & Execution</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Rich experience in event planning and project coordination. Capable of independently completing scheme design, resource coordination, and effect evaluation.
            </p>
          </div>

          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-purple-500/50 transition-colors">
            <div className="bg-purple-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Users className="text-purple-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Communication</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Calm and detailed personality with strong service awareness. Excellent communication skills, adept at cross-departmental collaboration and resource integration.
            </p>
          </div>

          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-green-500/50 transition-colors">
            <div className="bg-green-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="text-green-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Analysis & Research</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Proficient in data analysis methods. Skilled in using spatial software for market research, policy interpretation, and supporting strategic decision-making.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntroView;