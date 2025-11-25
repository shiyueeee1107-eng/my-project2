import React from 'react';
import { Mail, Phone, MapPin, Download } from 'lucide-react';

const ContactView: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="border-b border-slate-700 pb-4 text-center">
        <h2 className="text-3xl font-bold text-white">Get in Touch</h2>
        <p className="text-slate-400 mt-2">
          Open to opportunities in Urban Planning, Consulting, and Project Management.
        </p>
      </div>

      <div className="bg-slate-800 rounded-2xl border border-slate-700 p-8 shadow-xl">
         <div className="space-y-8">
           <div className="flex items-center gap-6 group">
             <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all">
               <Phone size={24} />
             </div>
             <div>
               <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1">Phone</label>
               <div className="text-xl text-white font-medium">(86) 189 9222 3393</div>
             </div>
           </div>

           <div className="flex items-center gap-6 group">
             <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
               <Mail size={24} />
             </div>
             <div>
               <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1">Email</label>
               <a href="mailto:octo_ber@163.com" className="text-xl text-white font-medium hover:text-blue-400 transition-colors">
                 octo_ber@163.com
               </a>
             </div>
           </div>

           <div className="flex items-center gap-6 group">
             <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 group-hover:bg-green-500 group-hover:text-white transition-all">
               <MapPin size={24} />
             </div>
             <div>
               <label className="block text-xs text-slate-500 uppercase tracking-wider mb-1">Location / Education</label>
               <div className="text-lg text-slate-300">Hong Kong / Wuhan</div>
             </div>
           </div>
         </div>

         <div className="mt-10 pt-8 border-t border-slate-700">
           <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02]">
             <Download size={20} /> Download Resume (PDF)
           </button>
           <p className="text-center text-slate-500 text-xs mt-4">
             Available for interviews immediately.
           </p>
         </div>
      </div>
    </div>
  );
};

export default ContactView;