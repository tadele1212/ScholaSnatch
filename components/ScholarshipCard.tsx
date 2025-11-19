import React from 'react';
import { Scholarship, ScholarshipStatus } from '../types';
import { Calendar, MapPin, DollarSign, ArrowRight } from 'lucide-react';

interface Props {
  scholarship: Scholarship;
}

const ScholarshipCard: React.FC<Props> = ({ scholarship }) => {
  const isOpeningSoon = scholarship.status === ScholarshipStatus.OPENING_SOON;
  const isClosed = scholarship.status === ScholarshipStatus.CLOSED;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full group">
      <div className="p-6 flex-1">
        <div className="flex justify-between items-start mb-4">
          <div className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${
            isOpeningSoon 
              ? "bg-amber-100 text-amber-700" 
              : isClosed 
                ? "bg-red-100 text-red-700"
                : "bg-green-100 text-green-700"
          }`}>
            {isOpeningSoon ? "OPENS SOON" : isClosed ? "CLOSED" : "ADMISSION OPEN"}
          </div>
          <div className="text-xs text-slate-400 font-medium">{scholarship.provider}</div>
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
          {scholarship.title}
        </h3>
        
        <p className="text-slate-500 text-sm mb-6 line-clamp-3">
          {scholarship.description}
        </p>

        <div className="space-y-2">
          <div className="flex items-center text-sm text-slate-600">
            <MapPin className="h-4 w-4 mr-2 text-slate-400" />
            {scholarship.country}
          </div>
          <div className="flex items-center text-sm text-slate-600">
            <DollarSign className="h-4 w-4 mr-2 text-slate-400" />
            {scholarship.amount}
          </div>
          <div className="flex items-center text-sm text-slate-600">
            <Calendar className="h-4 w-4 mr-2 text-slate-400" />
            <span className={isOpeningSoon ? "text-amber-600 font-medium" : "text-slate-600"}>
              Deadline: {scholarship.deadline}
            </span>
          </div>
        </div>
      </div>

      <div className="p-6 pt-0 mt-auto">
        <div className="flex flex-wrap gap-2 mb-4">
           {scholarship.fieldOfStudy.slice(0, 2).map((field, idx) => (
             <span key={idx} className="text-xs bg-slate-50 text-slate-500 px-2 py-1 rounded border border-slate-100">
               {field}
             </span>
           ))}
           {scholarship.fieldOfStudy.length > 2 && (
             <span className="text-xs bg-slate-50 text-slate-500 px-2 py-1 rounded border border-slate-100">
               +{scholarship.fieldOfStudy.length - 2}
             </span>
           )}
        </div>
        <button className="w-full py-2.5 px-4 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-colors flex items-center justify-center gap-2">
          View Details
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default ScholarshipCard;