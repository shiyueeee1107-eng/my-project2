import React from 'react';
import { GraduationCap, MapPin, Award } from 'lucide-react';
import { EducationItem } from '../../types';

const EducationView: React.FC = () => {
  const education: EducationItem[] = [
    {
      school: "The University of Hong Kong (HKU)",
      degree: "Master of Housing Management (Urban Studies & Housing)",
      period: "2024.09 – 2025.12",
      details: [
        "QS World Ranking: #11",
        "Key Courses: Smart and Sustainable Cities, Housing Planning and Sustainable Development, Transitional Cities and Housing Development, International Housing Policies and Practices, Housing Economics."
      ]
    },
    {
      school: "Huazhong Agricultural University",
      degree: "Bachelor of Land Resource Management",
      period: "2020.09 – 2024.07",
      details: [
        "211 Project, Double First-Class Discipline University",
        "Key Courses: Land Management, Macroeconomics, GIS, Land Use Planning, Urban Land Development, Real Estate Investment Analysis, Real Estate Appraisal.",
        "Honors: 2022 Volunteer Service Scholarship, 2022 Internet+ Competition Third Prize, 2023 Student Work Scholarship, 2023 National Innovation & Entrepreneurship Project."
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="border-b border-slate-700 pb-4">
        <h2 className="text-3xl font-bold text-white">Education Background</h2>
        <p className="text-slate-400 mt-2">
          Academic foundation in Urban Planning, GIS, and Housing Management.
        </p>
      </div>

      <div className="grid gap-6">
        {education.map((edu, index) => (
          <div key={index} className="bg-slate-800 rounded-xl border border-slate-700 p-8 flex flex-col md:flex-row gap-6 hover:border-slate-600 transition-colors">
            <div className="md:w-1/4 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-slate-700 pb-6 md:pb-0 md:pr-6">
               <div className="w-20 h-20 rounded-full bg-slate-700 flex items-center justify-center mb-4 text-slate-300">
                 <GraduationCap size={40} />
               </div>
               <div className="font-bold text-white text-lg">{edu.period.split('–')[0].trim()}</div>
               <div className="text-slate-500 text-sm">to</div>
               <div className="font-bold text-white text-lg">{edu.period.split('–')[1].trim()}</div>
            </div>
            
            <div className="md:w-3/4 space-y-4">
               <div>
                 <h3 className="text-2xl font-bold text-white">{edu.school}</h3>
                 <p className="text-xl text-blue-400">{edu.degree}</p>
               </div>
               
               <div className="space-y-2">
                 {edu.details.map((item, i) => (
                   <p key={i} className="text-slate-300 flex items-start gap-2">
                     <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-500 shrink-0"></span>
                     <span className="leading-relaxed">{item}</span>
                   </p>
                 ))}
               </div>

               {edu.honors && (
                 <div className="bg-yellow-900/20 border border-yellow-700/30 p-4 rounded-lg mt-4 flex gap-3">
                    <Award className="text-yellow-500 shrink-0" />
                    <div className="text-yellow-200 text-sm">
                      <span className="font-bold block mb-1">Honors & Awards</span>
                      {edu.honors}
                    </div>
                 </div>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationView;