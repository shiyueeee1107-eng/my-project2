import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import { AppView } from './types';
import IntroView from './components/views/IntroView';
import ExperienceView from './components/views/ThinkingView';
import EducationView from './components/views/VisionView';
import ProjectsView from './components/views/GroundingView';
import SkillsView from './components/views/AudioDemo';
import ContactView from './components/views/LiveView';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.PROFILE);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case AppView.PROFILE:
        return <IntroView onStart={() => setCurrentView(AppView.EXPERIENCE)} />;
      case AppView.EXPERIENCE:
        return <ExperienceView />;
      case AppView.EDUCATION:
        return <EducationView />;
      case AppView.PROJECTS:
        return <ProjectsView />;
      case AppView.SKILLS:
        return <SkillsView />;
      case AppView.CONTACT:
        return <ContactView />;
      default:
        return <IntroView onStart={() => setCurrentView(AppView.EXPERIENCE)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans selection:bg-blue-500/30">
      {/* Sidebar (Desktop) */}
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800 p-4 z-20 flex items-center justify-between">
         <span className="font-bold text-lg text-white">Shi Yue</span>
         <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-300 hover:text-white">
           <Menu />
         </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-slate-900 p-4 pt-20 md:hidden">
           <button onClick={() => setMobileMenuOpen(false)} className="absolute top-4 right-4 text-slate-400">Close</button>
           <div className="flex flex-col space-y-2">
             {Object.values(AppView).map((view) => (
               <button 
                  key={view} 
                  onClick={() => { setCurrentView(view); setMobileMenuOpen(false); }}
                  className="text-left text-lg py-3 px-4 rounded-lg hover:bg-slate-800 border-b border-slate-800/50 text-slate-300 capitalize"
               >
                 {view.toLowerCase()}
               </button>
             ))}
           </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-6 pt-24 md:pt-10 overflow-y-auto min-h-screen scroll-smooth">
        <div className="max-w-5xl mx-auto animate-in fade-in duration-500 slide-in-from-bottom-4">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;