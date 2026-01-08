'use client';

import { useState } from 'react';
import { generateContent } from './actions/generate';
import type { GeneratedContent, FormData } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [step, setStep] = useState<'input' | 'processing' | 'results'>('input');
  const [formData, setFormData] = useState<FormData>({
    topic: '',
    audience: '',
    tone: 'professional',
  });
  const [results, setResults] = useState<GeneratedContent | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showSources, setShowSources] = useState(false);

  const handleGenerate = async () => {
    if (!formData.topic.trim() || !formData.audience.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    setError(null);
    setStep('processing');

    const response = await generateContent(formData);

    if (response.success && response.data) {
      setResults(response.data);
      setStep('results');
    } else {
      setError(response.error || 'Something went wrong');
      setStep('input');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 selection:bg-zinc-900 selection:text-white font-sans">
      <AnimatePresence mode="wait">

        {/* INPUT STATE */}
        {step === 'input' && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-screen flex flex-col justify-center max-w-2xl mx-auto p-6"
          >
            <header className="mb-12 text-center">
              <h1 className="text-4xl font-bold tracking-tight mb-2">SignalFlow</h1>
              <p className="text-zinc-500">Transform ideas into multi-platform content.</p>
            </header>

            <div className="space-y-8">
              {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm border-l-2 border-red-500">
                  {error}
                </div>
              )}

              <div className="space-y-6">
                <div className="group">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2 ml-1">
                    What are you writing about?
                  </label>
                  <input
                    type="text"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    placeholder="e.g. The future of remote work..."
                    className="w-full bg-white text-lg p-4 rounded-xl border border-zinc-200 focus:border-zinc-800 focus:ring-1 focus:ring-zinc-800 transition-all outline-none placeholder:text-zinc-300 shadow-sm"
                    autoFocus
                  />
                </div>

                <div className="group">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2 ml-1">
                    Who is this for?
                  </label>
                  <input
                    type="text"
                    value={formData.audience}
                    onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
                    placeholder="e.g. Tech Founders, Marketing Managers..."
                    className="w-full bg-white text-lg p-4 rounded-xl border border-zinc-200 focus:border-zinc-800 focus:ring-1 focus:ring-zinc-800 transition-all outline-none placeholder:text-zinc-300 shadow-sm"
                  />
                </div>

                <div className="group">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2 ml-1">
                    Select Tone
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['professional', 'casual', 'authoritative', 'conversational'].map((t) => (
                      <button
                        key={t}
                        onClick={() => setFormData({ ...formData, tone: t as any })}
                        className={`py-3 px-4 rounded-lg text-sm font-medium transition-all ${
                          formData.tone === t
                            ? 'bg-zinc-900 text-white shadow-lg'
                            : 'bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-400'
                        }`}
                      >
                        {t.charAt(0).toUpperCase() + t.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleGenerate}
                  disabled={!formData.topic.trim() || !formData.audience.trim()}
                  className="w-full bg-zinc-900 text-white text-lg font-medium py-5 rounded-xl hover:bg-black transition-all shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  Generate Content
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* PROCESSING STATE */}
        {step === 'processing' && (
          <motion.div
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col items-center justify-center p-6"
          >
            <div className="w-16 h-16 border-4 border-zinc-200 border-t-zinc-900 rounded-full animate-spin mb-8"></div>
            <h2 className="text-2xl font-semibold text-zinc-900 mb-2">Crafting your content</h2>
            <p className="text-zinc-500 max-w-sm text-center">
              Our agents are researching {formData.topic} and adapting it for your audience.
            </p>
          </motion.div>
        )}

        {/* RESULTS STATE */}
        {step === 'results' && results && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen bg-white"
          >
            <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-zinc-100 z-50">
              <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                <span className="font-bold text-lg tracking-tight">SignalFlow</span>
                <button
                  onClick={() => {
                    setStep('input');
                    setResults(null);
                  }}
                  className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
                >
                  Start Over
                </button>
              </div>
            </nav>

            <div className="max-w-5xl mx-auto px-6 py-24 space-y-16">

              {/* RESEARCH SECTION ENHANCED */}
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px bg-zinc-200 flex-grow"></div>
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Research</span>
                  <div className="h-px bg-zinc-200 flex-grow"></div>
                </div>

                <div className="bg-zinc-50 rounded-2xl p-8 border border-zinc-100 space-y-8">

                  {/* Header & Key Stats */}
                  <div>
                    <h3 className="text-xl font-semibold mb-6 text-zinc-900 flex items-center gap-2">
                       KEY INSIGHTS
                    </h3>

                    {results.research.statistics && results.research.statistics.length > 0 && (
                      <div className="grid sm:grid-cols-2 gap-4 mb-8">
                        {results.research.statistics.map((stat, i) => (
                          <div key={i} className="bg-white p-5 rounded-xl border border-zinc-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                            <span className="text-zinc-400 font-mono text-xs mb-2 block">0{i+1}</span>
                            <p className="text-zinc-900 font-medium leading-relaxed">
                              {stat}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="space-y-4">
                       <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Analysis</h4>
                       <ul className="space-y-4">
                        {results.research.keyPoints.map((point, i) => (
                          <li key={i} className="flex gap-4 text-zinc-700 leading-relaxed">
                             <span className="w-1.5 h-1.5 bg-zinc-300 rounded-full mt-2 shrink-0"></span>
                             {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="grid gap-8 pt-8 border-t border-zinc-200">

                    {/* Trends */}
                    {results.research.trends && results.research.trends.length > 0 && (
                      <div>
                        <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4">Emerging Trends</h4>
                        <ul className="space-y-3">
                          {results.research.trends.map((trend, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-zinc-700">
                              <span className="bg-zinc-100 p-1.5 rounded-md text-zinc-500 mt-0.5">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                </svg>
                              </span>
                              <span className="pt-1">{trend}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="grid gap-8 pt-8">
                    {/* Collapsible Sources */}
                    {results.research.rawSources && results.research.rawSources.length > 0 && (
                      <div>
                         <button
                          onClick={() => setShowSources(!showSources)}
                          className="flex items-center justify-between w-full text-left group mb-4"
                        >
                          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider group-hover:text-zinc-600 transition-colors">
                            Verified Sources ({results.research.rawSources.length})
                          </h4>
                          <svg
                            className={`w-4 h-4 text-zinc-400 transform transition-transform ${showSources ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>

                        <AnimatePresence>
                          {showSources && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="space-y-2 pb-2">
                                {results.research.rawSources.map((source, i) => (
                                  <a
                                    key={i}
                                    href={source.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group block p-3 rounded-lg bg-white border border-zinc-100 hover:border-zinc-300 transition-all hover:shadow-sm"
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-xs font-medium text-zinc-700 truncate group-hover:text-zinc-900">
                                        {source.title}
                                      </span>
                                      <svg className="w-3 h-3 text-zinc-300 group-hover:text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                      </svg>
                                    </div>
                                    <div className="text-[10px] text-zinc-400 mt-0.5 truncate max-w-[200px]">
                                      {new URL(source.url).hostname.replace('www.', '')}
                                    </div>
                                  </a>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>

                   {results.research.lastUpdated && (
                    <div className="text-xs text-zinc-400 text-right pt-2">
                      Updated: {results.research.lastUpdated}
                    </div>
                  )}

                </div>
              </section>

              <div className="grid md:grid-cols-2 gap-12">

                {/* LINKEDIN */}
                <section>
                   <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-blue-700"></span>
                       LinkedIn
                    </h3>
                    <button
                      onClick={() => copyToClipboard(results.linkedin)}
                      className="text-xs font-medium bg-zinc-100 hover:bg-zinc-200 text-zinc-900 px-3 py-1.5 rounded-full transition-colors"
                    >
                      Copy Text
                    </button>
                  </div>
                  <div className="bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-zinc-100 overflow-hidden">
                    <div className="p-6 whitespace-pre-wrap text-zinc-700 leading-relaxed">
                      {results.linkedin}
                    </div>
                  </div>
                </section>

                {/* TWITTER */}
                <section>
                   <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-black"></span>
                       X / Twitter Thread
                    </h3>
                    <button
                      onClick={() => copyToClipboard(results.twitter.join('\n\n'))}
                      className="text-xs font-medium bg-zinc-100 hover:bg-zinc-200 text-zinc-900 px-3 py-1.5 rounded-full transition-colors"
                    >
                      Copy All
                    </button>
                  </div>
                  <div className="space-y-4">
                    {results.twitter.map((tweet, i) => (
                      <div key={i} className="bg-white p-5 rounded-xl text-zinc-700 shadow-[0_4px_12px_rgb(0,0,0,0.03)] border border-zinc-100">
                        {tweet}
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* BLOG */}
              <section className="border-t border-zinc-100 pt-16">
                 <div className="flex items-center gap-3 mb-8">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <h3 className="text-xl font-bold">Blog Outline</h3>
                </div>

                <div className="max-w-3xl mx-auto">
                  <h1 className="text-3xl md:text-4xl font-seriff font-bold mb-8 text-zinc-900 leading-tight">
                    {results.blog.title}
                  </h1>

                  <div className="space-y-12">
                     {results.blog.outline.map((section, i) => (
                      <div key={i} className="relative pl-8 border-l border-zinc-200">
                        <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full border-2 border-white bg-zinc-300 ring-4 ring-white"></span>
                        <h4 className="text-lg font-semibold text-zinc-900 mb-4">{section.section}</h4>
                        <ul className="space-y-3">
                          {section.points.map((point, j) => (
                            <li key={j} className="text-zinc-600 leading-relaxed flex gap-3">
                              <span className="bg-zinc-100 text-zinc-500 rounded-full w-5 h-5 flex items-center justify-center text-[10px] sm:mt-0.5 shrink-0">
                                {j + 1}
                              </span>
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <div className="h-32 flex items-center justify-center text-zinc-400 text-sm">
                Generated with SignalFlow
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}