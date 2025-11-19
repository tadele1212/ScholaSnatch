import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import ScholarshipCard from './components/ScholarshipCard';
import LiveNews from './components/LiveNews';
import { searchScholarships } from './services/geminiService';
import { Scholarship, SearchCriteria } from './types';
import { Search, SlidersHorizontal, Loader2, BookOpen, Globe, GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [criteria, setCriteria] = useState<SearchCriteria>({
    fieldOfStudy: '',
    targetCountry: '',
    degreeLevel: 'Master'
  });
  
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = useCallback(async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!criteria.fieldOfStudy) return;

    setLoading(true);
    setHasSearched(true);
    // Clear previous results to show loading state clearly
    setScholarships([]); 
    
    const results = await searchScholarships(criteria);
    setScholarships(results);
    setLoading(false);
  }, [criteria]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setCriteria(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <div className="bg-indigo-700 py-16 sm:py-24 relative overflow-hidden">
          {/* Abstract Shapes */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-30"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-purple-500 rounded-full blur-3xl opacity-30"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
                Find Scholarships <span className="text-indigo-200">Before They Close</span>
              </h1>
              <p className="text-lg text-indigo-100 mb-8">
                Get matched with global opportunities as soon as admission opens. AI-powered discovery for your academic future.
              </p>
            </div>

            {/* Search Card */}
            <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-4xl mx-auto transform transition-all">
              <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-4">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Field of Study</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <BookOpen className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      name="fieldOfStudy"
                      value={criteria.fieldOfStudy}
                      onChange={handleInputChange}
                      placeholder="e.g. Computer Science"
                      className="pl-10 w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                      required
                    />
                  </div>
                </div>
                
                <div className="md:col-span-3">
                   <label className="block text-sm font-medium text-slate-700 mb-1">Target Country</label>
                   <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Globe className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      name="targetCountry"
                      value={criteria.targetCountry}
                      onChange={handleInputChange}
                      placeholder="Any"
                      className="pl-10 w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="md:col-span-3">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Degree Level</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <GraduationCap className="h-5 w-5 text-slate-400" />
                    </div>
                    <select
                      name="degreeLevel"
                      value={criteria.degreeLevel}
                      onChange={handleInputChange}
                      className="pl-10 w-full rounded-lg border-slate-300 border p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white appearance-none"
                    >
                      <option value="Bachelor">Bachelor</option>
                      <option value="Master">Master</option>
                      <option value="PhD">PhD</option>
                      <option value="Postdoc">Postdoc</option>
                    </select>
                  </div>
                </div>

                <div className="md:col-span-2 flex items-end">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
                    Search
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Results */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-900">
                  {hasSearched ? 'Matched Opportunities' : 'Featured Opportunities'}
                </h2>
                {hasSearched && !loading && (
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <SlidersHorizontal className="h-4 w-4" />
                    <span>Filtered by Relevance</span>
                  </div>
                )}
              </div>

              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm h-64 animate-pulse">
                      <div className="flex justify-between mb-4">
                        <div className="h-6 w-24 bg-slate-200 rounded-full"></div>
                        <div className="h-4 w-20 bg-slate-200 rounded"></div>
                      </div>
                      <div className="h-6 w-3/4 bg-slate-200 rounded mb-2"></div>
                      <div className="h-4 w-full bg-slate-200 rounded mb-6"></div>
                      <div className="space-y-2">
                        <div className="h-4 w-1/3 bg-slate-200 rounded"></div>
                        <div className="h-4 w-1/2 bg-slate-200 rounded"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : scholarships.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {scholarships.map((sch, index) => (
                    <ScholarshipCard key={index} scholarship={sch} />
                  ))}
                </div>
              ) : hasSearched ? (
                <div className="bg-white rounded-xl p-12 text-center border border-slate-200 border-dashed">
                  <div className="mx-auto h-12 w-12 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <Search className="h-6 w-6 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900">No scholarships found</h3>
                  <p className="text-slate-500">Try adjusting your filters or search for a broader field of study.</p>
                </div>
              ) : (
                <div className="bg-white rounded-xl p-8 text-center border border-slate-200">
                  <p className="text-slate-500">Enter your field of study above to find tailored opportunities.</p>
                </div>
              )}
            </div>

            {/* Right Column: Live News */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <LiveNews />
                
                {/* Helper Card */}
                <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100">
                  <h3 className="font-bold text-indigo-900 mb-2">Tip for Applicants</h3>
                  <p className="text-indigo-700 text-sm">
                    Most major scholarships open 6-12 months before the academic year starts. Set up your profile now to get notified instantly when the next cycle begins.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default App;