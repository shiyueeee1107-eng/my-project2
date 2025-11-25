import React from 'react';
import { Building2, Calendar, MapPin } from 'lucide-react';
import { ExperienceItem } from '../../types';

const ExperienceView: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      company: "CCID Consulting (赛迪顾问股份有限公司)",
      role: "Park Consulting Intern (园区咨询)",
      period: "2025.08 – 2025.10",
      details: [
        "Reporting & Service System Construction: Responsible for organizing materials for the national-level park 'Top 100 List' evaluation; assisted in optimizing full-lifecycle operation processes for park enterprises.",
        "Industrial Research: Participated in park industrial planning and supply chain layout research; completed upstream/downstream analysis and benchmarking evaluations to provide data support for long-term operational strategies."
      ]
    },
    {
      company: "Logan Group (Hong Kong) (龙光集团有限公司)",
      role: "Sales Assistant Intern",
      period: "2025.03 – 2025.07",
      details: [
        "Demand Analysis: Analyzed client site selection needs, combining location, supporting facilities, and cost factors to match appropriate policies and financial solutions.",
        "Data Management: Built and maintained client information databases, tracking intention and transaction status in real-time to support sales operations and procurement decisions."
      ]
    },
    {
      company: "Yulin Natural Resources Bureau Design Center",
      role: "Planning & Design Intern",
      period: "2024.04 – 2024.05",
      details: [
        "Plan Evaluation & Optimization: Verified compliance of master/zoning planning projects; conducted sunlight and noise simulation analysis to evaluate environmental impact and optimize building layouts.",
        "Data-Driven Decision Support: Integrated multi-source data (current status, history, planning) for analysis, ensuring project compliance by comparing multi-domain standards."
      ]
    },
    {
      company: "Wuhan Jianghua Industry Co., Ltd.",
      role: "Planning & Management Intern",
      period: "2023.06 – 2023.07",
      details: [
        "Analysis & Strategy Formulation: Assessed the impact of urban renewal on land use; identified potential development constraints and opportunities to update strategies.",
        "Data Insight Extraction: Organized and analyzed land transaction information to study market trends; analyzed land use change processes using key data.",
        "Information Management Standardization: Classified and identified buildings (usage, protection level); created and maintained land reserve information databases."
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="border-b border-slate-700 pb-4">
        <h2 className="text-3xl font-bold text-white">Professional Experience</h2>
        <p className="text-slate-400 mt-2">
          Track record in consulting, real estate, and urban planning sectors.
        </p>
      </div>

      <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
        {experiences.map((exp, index) => (
          <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            
            {/* Icon on timeline */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-700 bg-slate-900 group-[.is-active]:bg-blue-600 text-slate-300 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
              <Building2 size={18} />
            </div>

            {/* Card Content */}
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm hover:shadow-md hover:border-blue-500/30 transition-all">
              <div className="flex flex-col mb-2">
                <h3 className="font-bold text-lg text-white">{exp.company}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-blue-400 font-medium">
                   <span>{exp.role}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-2 uppercase tracking-wide font-semibold">
                   <Calendar size={12} /> {exp.period}
                </div>
              </div>
              <ul className="space-y-2 mt-4">
                {exp.details.map((detail, idx) => (
                  <li key={idx} className="text-slate-300 text-sm leading-relaxed pl-3 border-l-2 border-slate-600">
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
            
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceView;