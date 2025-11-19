import React, { useEffect, useState } from 'react';
import { getLiveScholarshipNews } from '../services/geminiService';
import { NewsItem } from '../types';
import { Radio, ExternalLink, RefreshCw } from 'lucide-react';
import ReactMarkdown from 'react-markdown'; // Standard markdown rendering isn't included in prompt packages, I will use simple rendering instead to avoid external dependency issues if not installed.

// Note: Since I cannot guarantee 'react-markdown' is installed, I will render text safely with simple paragraphs.
// If this was a real production app, I'd add it to package.json. Here I'll do a simple split/map.

const LiveNews: React.FC = () => {
  const [news, setNews] = useState<NewsItem | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchNews = async () => {
    setLoading(true);
    const data = await getLiveScholarshipNews();
    setNews(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 text-white shadow-xl overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>

      <div className="flex justify-between items-center mb-6 relative z-10">
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="absolute -inset-1 bg-red-500 rounded-full animate-ping opacity-75"></div>
            <Radio className="h-5 w-5 text-red-400 relative z-10" />
          </div>
          <h2 className="text-lg font-bold">Live Admission Updates</h2>
        </div>
        <button 
          onClick={fetchNews} 
          disabled={loading}
          className="text-slate-400 hover:text-white transition-colors"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="space-y-4 relative z-10 min-h-[150px]">
        {loading ? (
          <div className="space-y-3 animate-pulse">
            <div className="h-4 bg-slate-700 rounded w-3/4"></div>
            <div className="h-4 bg-slate-700 rounded w-full"></div>
            <div className="h-4 bg-slate-700 rounded w-5/6"></div>
          </div>
        ) : news ? (
          <>
            <div className="prose prose-invert prose-sm max-w-none text-slate-300">
              {/* Simple rendering of the text response */}
              {news.text.split('\n').map((line, i) => (
                <p key={i} className="mb-2">{line}</p>
              ))}
            </div>
            
            {news.sources && news.sources.length > 0 && (
              <div className="mt-6 pt-4 border-t border-slate-700">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-3">Verified Sources</p>
                <div className="flex flex-wrap gap-2">
                  {news.sources.map((source, idx) => (
                     source.web?.uri ? (
                      <a 
                        key={idx}
                        href={source.web.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-700/50 hover:bg-slate-700 text-xs text-indigo-300 transition-colors truncate max-w-[200px]"
                      >
                        <ExternalLink className="h-3 w-3" />
                        {source.web.title || "Source Link"}
                      </a>
                     ) : null
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <p className="text-slate-400 italic">No recent updates found. Check back later.</p>
        )}
      </div>
    </div>
  );
};

export default LiveNews;