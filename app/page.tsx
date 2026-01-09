'use client';

import { useState, useRef } from 'react';
import { performResearch, generateDrafts } from './actions/generate';
import type { GeneratedContent, FormData, ResearchOutput } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { VoiceProfilePicker } from '@/components/voice-profile-picker';
import { profilesList } from '@/lib/agents/clients/profile-list';

export default function Home() {
  const [step, setStep] = useState<'input' | 'researching' | 'drafting' | 'results'>('input');
  const [formData, setFormData] = useState<FormData>({
    topic: '',
    audience: '',
    tone: 'professional',
  });
  const [clientId, setClientId] = useState<string>('indie-saas-founder');
  const [results, setResults] = useState<GeneratedContent | null>(null);
  const [researchData, setResearchData] = useState<ResearchOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showSources, setShowSources] = useState(false);
  const [showDebug, setShowDebug] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!formData.topic.trim() || !formData.audience.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    setError(null);
    setStep('researching');

    try {
      // Step 1: Research
      const researchRes = await performResearch(formData);
      if (!researchRes.success || !researchRes.data) throw new Error(researchRes.error);

      setResearchData(researchRes.data);
      setStep('drafting');

      // Step 2: Drafting with Client Profile
      const draftsRes = await generateDrafts(formData, researchRes.data, clientId);
      if (!draftsRes.success || !draftsRes.data) throw new Error(draftsRes.error);

      setResults({
        research: researchRes.data,
        ...draftsRes.data
      });
      setStep('results');

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setStep('input');
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExport = () => {
    if (!results) return;

    const markdown = `# SignalFlow Report: ${formData.topic}

## Research Insights
${results.research.keyPoints.map(p => `- ${p}`).join('\n')}

### Statistics
${results.research.statistics.map(s => `- ${s}`).join('\n')}

### Trends
${results.research.trends.map(t => `- ${t}`).join('\n')}

## LinkedIn Post
${results.linkedin}

## Twitter Thread
${results.twitter.join('\n\n---\n\n')}

## Blog Outline: ${results.blog.title}
${results.blog.outline.map(s => `### ${s.section}\n${s.points.map(p => `- ${p}`).join('\n')}`).join('\n\n')}

## Sources
${results.research.rawSources?.map(s => `- [${s.title}](${s.url})`).join('\n')}
    `;

    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `signalflow-report-${new Date().toISOString().split('T')[0]}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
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

                <VoiceProfilePicker
                  selectedId={clientId}
                  onSelect={setClientId}
                />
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

        {/* LOADING STATES */}
        {(step === 'researching' || step === 'drafting') && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col items-center justify-center p-6"
          >
            <div className="w-16 h-16 border-4 border-zinc-200 border-t-zinc-900 rounded-full animate-spin mb-8"></div>

            <AnimatePresence mode="wait">
              {step === 'researching' ? (
                <motion.div
                  key="researching"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-center"
                >
                  <h2 className="text-2xl font-semibold text-zinc-900 mb-2">Analyzing the web</h2>
                  <p className="text-zinc-500 max-w-sm">
                    Gathering stats, trends, and insights for {formData.topic}...
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="drafting"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-center"
                >
                  <h2 className="text-2xl font-semibold text-zinc-900 mb-2">Drafting content</h2>
                  <p className="text-zinc-500 max-w-sm">
                    Applying {profilesList.find(p => p.id === clientId)?.name || 'selected'} voice...
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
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
                <div className="flex items-center gap-4">
                  <button
                    onClick={handleExport}
                    className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download Report
                  </button>
                  <div className="h-4 w-px bg-zinc-200"></div>
                  <button
                    onClick={() => {
                      setStep('input');
                      setResults(null);
                      setResearchData(null);
                    }}
                    className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
                  >
                    Start Over
                  </button>
                </div>
              </div>
            </nav>

            <div className="max-w-5xl mx-auto px-6 py-24 space-y-16">

              {/* RESULTS SUMMARY SECTION */}
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Topic', value: formData.topic, icon: (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    )},
                    { label: 'Audience', value: formData.audience, icon: (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    )},
                    { label: 'Tone', value: formData.tone, icon: (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    )},
                    { label: 'Profile', value: profilesList.find(p => p.id === clientId)?.name || clientId, icon: (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    )},
                  ].map((item, i) => (
                    <div key={i} className="bg-zinc-800 border border-zinc-700 rounded-2xl p-4 transition-all">
                      <div className="flex items-center gap-2 mb-1.5 text-zinc-300">
                        {item.icon}
                        <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
                      </div>
                      <div className="text-sm font-semibold text-zinc-50 line-clamp-2">
                        {item.value || 'Not specified'}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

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

                  <div className="grid gap-8 pt-8 border-t border-zinc-200 mb-0">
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
                      onClick={() => copyToClipboard(results.linkedin, 'linkedin')}
                      className="text-xs font-medium bg-zinc-100 hover:bg-zinc-200 text-zinc-900 px-3 py-1.5 rounded-full transition-colors flex items-center gap-2"
                    >
                      {copiedId === 'linkedin' ? (
                        <>
                          <span className="text-green-600">✓</span> Copied
                        </>
                      ) : (
                        'Copy Text'
                      )}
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
                      onClick={() => copyToClipboard(results.twitter.join('\n\n'), 'twitter')}
                      className="text-xs font-medium bg-zinc-100 hover:bg-zinc-200 text-zinc-900 px-3 py-1.5 rounded-full transition-colors flex items-center gap-2"
                    >
                      {copiedId === 'twitter' ? (
                        <>
                          <span className="text-green-600">✓</span> Copied
                        </>
                      ) : (
                        'Copy All'
                      )}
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

              <div className="pt-24 pb-12 border-t border-zinc-100">
                <div className="flex flex-col items-center justify-center gap-4">
                  <p className="text-zinc-400 text-sm">
                    Generated with SignalFlow
                  </p>

                  <button
                    onClick={() => setShowDebug(!showDebug)}
                    className="text-xs text-zinc-300 hover:text-zinc-500 transition-colors font-mono"
                  >
                    {showDebug ? 'Hide Debug Info' : 'Show Debug Info'}
                  </button>

                  {showDebug && (
                    <div className="w-full max-w-4xl bg-zinc-900 rounded-xl p-6 overflow-hidden mt-4">
                      <div className="flex items-center justify-between mb-4">
                         <h4 className="text-zinc-400 text-xs uppercase tracking-wider font-bold">Raw Response Data</h4>
                         <button
                           onClick={() => copyToClipboard(JSON.stringify(results, null, 2), 'debug')}
                           className="text-[10px] text-zinc-500 hover:text-white transition-colors"
                         >
                           {copiedId === 'debug' ? 'Copied!' : 'Copy JSON'}
                         </button>
                      </div>
                      <pre className="text-[10px] text-zinc-500 font-mono overflow-auto max-h-[400px] leading-relaxed">
                        {JSON.stringify(results, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}