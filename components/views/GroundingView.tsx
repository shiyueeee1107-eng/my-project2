import React from 'react';
import { Users, Megaphone, Map, FileText } from 'lucide-react';

const ProjectsView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="border-b border-slate-700 pb-4">
        <h2 className="text-3xl font-bold text-white">Practice & Leadership</h2>
        <p className="text-slate-400 mt-2">
          Extracurricular achievements, leadership roles, and volunteer work.
        </p>
      </div>

      <div className="grid gap-8">
        {/* Project 1 */}
        <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700">
          <div className="bg-slate-900/50 p-6 border-b border-slate-700 flex justify-between items-start">
            <div>
              <h3 className="text-xl font-bold text-white">Huazhong Agricultural University Youth League</h3>
              <p className="text-blue-400 font-medium">Career Planning & Entrepreneurship Development Dept - Head</p>
            </div>
            <span className="text-slate-500 text-sm font-mono">2022.09 – 2023.07</span>
          </div>
          <div className="p-6 space-y-4">
             <div className="flex gap-4 items-start">
               <div className="bg-blue-500/10 p-2 rounded text-blue-400 shrink-0"><Megaphone size={20} /></div>
               <div>
                 <h4 className="font-semibold text-slate-200 mb-1">"Set Sail" Career Planning Competition</h4>
                 <p className="text-slate-400 text-sm leading-relaxed">
                   Independently completed the overall plan, format design, and promotion. Collaborated with the Career Guidance Center and 3 external enterprises. Attracted over 300 students with a 92% satisfaction rate.
                 </p>
               </div>
             </div>
             <div className="flex gap-4 items-start">
               <div className="bg-purple-500/10 p-2 rounded text-purple-400 shrink-0"><Users size={20} /></div>
               <div>
                 <h4 className="font-semibold text-slate-200 mb-1">Brand Lecture Series</h4>
                 <p className="text-slate-400 text-sm leading-relaxed">
                   Invited 2 successful alumni entrepreneurs and 1 local incubator head for innovation lectures. engaged over 200 student participants, broadening career horizons.
                 </p>
               </div>
             </div>
          </div>
        </div>

        {/* Project 2 */}
        <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700">
          <div className="bg-slate-900/50 p-6 border-b border-slate-700 flex justify-between items-start">
            <div>
              <h3 className="text-xl font-bold text-white">Qimin Society - Yunnan Volunteer Teaching Project</h3>
              <p className="text-green-400 font-medium">Project Head</p>
            </div>
            <span className="text-slate-500 text-sm font-mono">2022.04 – 2022.07</span>
          </div>
          <div className="p-6 space-y-4">
             <div className="flex gap-4 items-start">
               <div className="bg-green-500/10 p-2 rounded text-green-400 shrink-0"><FileText size={20} /></div>
               <div>
                 <h4 className="font-semibold text-slate-200 mb-1">Project Management</h4>
                 <p className="text-slate-400 text-sm leading-relaxed">
                   Coordinated the full process: plan proposal (curriculum building), 20 hours of pre-trip training, and 3 weeks of teaching execution. Successfully delivered 10 innovative courses to 50+ students.
                 </p>
               </div>
             </div>
             <div className="flex gap-4 items-start">
               <div className="bg-yellow-500/10 p-2 rounded text-yellow-400 shrink-0"><Map size={20} /></div>
               <div>
                 <h4 className="font-semibold text-slate-200 mb-1">Resource Integration</h4>
                 <p className="text-slate-400 text-sm leading-relaxed">
                   Led cross-regional resource docking. Established a stable local cooperation mechanism with the local school regarding teaching content and logistics, receiving written recognition.
                 </p>
               </div>
             </div>
          </div>
        </div>

        {/* Project 3 */}
        <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700">
          <div className="bg-slate-900/50 p-6 border-b border-slate-700 flex justify-between items-start">
            <div>
              <h3 className="text-xl font-bold text-white">Huazhong Agricultural University Student Union</h3>
              <p className="text-purple-400 font-medium">Secretariat Staff</p>
            </div>
            <span className="text-slate-500 text-sm font-mono">2020.09 – 2022.07</span>
          </div>
          <div className="p-6 space-y-4">
             <div className="flex gap-4 items-start">
               <div className="bg-slate-700 p-2 rounded text-slate-300 shrink-0"><Users size={20} /></div>
               <div>
                 <h4 className="font-semibold text-slate-200 mb-1">Organization & Management</h4>
                 <p className="text-slate-400 text-sm leading-relaxed">
                   Responsible for the Student Representative Congress planning and execution (agenda setting, drafting documents, on-site dispatch). Achieved 95% satisfaction and received university-level "Outstanding Organization" award.
                 </p>
               </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProjectsView;