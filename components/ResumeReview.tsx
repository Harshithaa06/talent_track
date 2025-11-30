import React, { useState } from 'react';
import { analyzeResume } from '../services/gemini';
import { Upload, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface AnalysisResult {
  score: number;
  keyMatches: string[];
  missingKeywords: string[];
  improvements: string[];
  summary: string;
}

export const ResumeReview: React.FC = () => {
  const [jobDesc, setJobDesc] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async () => {
    if (!jobDesc || !resumeText) return;
    
    setLoading(true);
    try {
      const analysis = await analyzeResume(resumeText, jobDesc);
      setResult(analysis);
    } catch (error) {
      console.error(error);
      alert('Failed to analyze resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-10">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI Resume Review</h1>
        <p className="text-gray-500 text-sm mt-1">Optimize your resume for specific job descriptions using Gemini AI</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Paste Job Description</label>
          <textarea
            className="w-full h-64 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none resize-none text-sm leading-relaxed"
            placeholder="Paste the full job description here..."
            value={jobDesc}
            onChange={(e) => setJobDesc(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Paste Resume Text</label>
          <textarea
            className="w-full h-64 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none resize-none text-sm leading-relaxed"
            placeholder="Paste your resume content here..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleAnalyze}
          disabled={loading || !jobDesc || !resumeText}
          className="flex items-center gap-2 bg-indigo-600 disabled:bg-indigo-300 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium shadow-md transition-all"
        >
          {loading ? <Loader2 className="animate-spin" /> : <FileText size={20} />}
          {loading ? 'Analyzing...' : 'Analyze My Resume'}
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Analysis Results</h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 font-medium">Match Score:</span>
              <span className={`text-xl font-bold ${result.score >= 70 ? 'text-emerald-600' : result.score >= 40 ? 'text-amber-500' : 'text-rose-500'}`}>
                {result.score}%
              </span>
            </div>
          </div>
          
          <div className="p-8 space-y-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Executive Summary</h3>
              <p className="text-gray-600 leading-relaxed">{result.summary}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-emerald-700 flex items-center gap-2 mb-4">
                  <CheckCircle size={18} />
                  Matched Keywords
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.keyMatches.map((kw, i) => (
                    <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-700 text-sm rounded-full border border-emerald-100">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-rose-600 flex items-center gap-2 mb-4">
                  <AlertCircle size={18} />
                  Missing Keywords
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.missingKeywords.map((kw, i) => (
                    <span key={i} className="px-3 py-1 bg-rose-50 text-rose-700 text-sm rounded-full border border-rose-100">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-indigo-700 mb-4">Suggested Improvements</h3>
              <ul className="space-y-3">
                {result.improvements.map((imp, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <div className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                      {i + 1}
                    </div>
                    {imp}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};