'use client';

import { useState } from 'react';

export default function AcademicAbstractPage() {
  const [topic, setTopic] = useState('');
  const [paperTitle, setPaperTitle] = useState('');
  const [keywords, setKeywords] = useState('');
  const [abstractType, setAbstractType] = useState('descriptive');
  const [wordCount, setWordCount] = useState('250');
  const [field, setField] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    setError('');
    setResult('');

    const prompt = `You are an expert academic writing assistant. Generate a ${abstractType} abstract for an academic paper.

Paper Title: ${paperTitle || 'Not specified'}
Research Field: ${field || 'General'}
Keywords: ${keywords || 'Not specified'}
Target Word Count: ${wordCount} words

Research Topic/Content: ${topic}

Requirements:
- Write in formal academic prose
- Structure: Background, Purpose, Methods, Results, Conclusion (for descriptive) or Summary (for informative)
- Avoid abbreviations and first-person pronouns unless field-appropriate
- Include 3-5 representative keywords
- Make it suitable for ${field || 'academic'} journal submission

Also generate a brief Executive Summary (150-200 words) suitable for policy makers or general leadership audiences.`;

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-2xl">📄</div>
            <h1 className="text-3xl font-bold text-white">AI Academic Abstract & Executive Summary Generator</h1>
          </div>
          <p className="text-gray-400 text-sm ml-13">Generate publication-ready abstracts and executive summaries for academic papers</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-5 backdrop-blur-sm">
              <h2 className="text-sm font-semibold text-indigo-300 uppercase tracking-wider mb-4">Paper Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Paper Title</label>
                  <input value={paperTitle} onChange={(e) => setPaperTitle(e.target.value)} placeholder="e.g. Transformer-Based Sentiment Analysis..." className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/70 focus:ring-1 focus:ring-indigo-500/30 transition-all" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Research Field / Discipline</label>
                  <input value={field} onChange={(e) => setField(e.target.value)} placeholder="e.g. Computer Science, Biology..." className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/70 focus:ring-1 focus:ring-indigo-500/30 transition-all" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Keywords (comma-separated)</label>
                  <input value={keywords} onChange={(e) => setKeywords(e.target.value)} placeholder="e.g. NLP, transformers, sentiment..." className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/70 focus:ring-1 focus:ring-indigo-500/30 transition-all" />
                </div>
              </div>
            </div>

            <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-5 backdrop-blur-sm">
              <h2 className="text-sm font-semibold text-indigo-300 uppercase tracking-wider mb-4">Abstract Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Abstract Type</label>
                  <select value={abstractType} onChange={(e) => setAbstractType(e.target.value)} className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500/70 focus:ring-1 focus:ring-indigo-500/30 transition-all">
                    <option value="descriptive">Descriptive (Conference)</option>
                    <option value="informative">Informative (Journal)</option>
                    <option value="structured">Structured (IMRaD)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Target Word Count</label>
                  <select value={wordCount} onChange={(e) => setWordCount(e.target.value)} className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500/70 focus:ring-1 focus:ring-indigo-500/30 transition-all">
                    <option value="150">~150 words</option>
                    <option value="250">~250 words</option>
                    <option value="350">~350 words</option>
                    <option value="500">~500 words</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Main Input & Output */}
          <div className="lg:col-span-3 space-y-5">
            <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-5 backdrop-blur-sm">
              <label className="block text-xs text-gray-400 mb-1.5 font-semibold uppercase tracking-wider">Research Summary / Main Findings</label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Describe your paper's research question, methodology, key findings, and conclusions..."
                rows={7}
                className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/70 focus:ring-1 focus:ring-indigo-500/30 transition-all resize-none"
              />
              <button
                onClick={handleSubmit}
                disabled={loading || !topic.trim()}
                className="mt-3 w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="animate-spin">⟳</span>
                    Generating Abstract...
                  </>
                ) : (
                  <>✦ Generate Abstract & Executive Summary</>
                )}
              </button>
            </div>

            {error && (
              <div className="bg-red-900/20 border border-red-800/50 rounded-xl px-4 py-3 text-red-300 text-sm">
                {error}
              </div>
            )}

            {result && (
              <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-5 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-indigo-300 uppercase tracking-wider">Generated Output</h3>
                  <button
                    onClick={() => navigator.clipboard.writeText(result)}
                    className="text-xs text-gray-400 hover:text-white transition-colors bg-gray-800/70 px-3 py-1.5 rounded-lg border border-gray-700/50"
                  >
                    Copy
                  </button>
                </div>
                <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono leading-relaxed bg-gray-950/60 rounded-xl p-4 border border-gray-800/50 overflow-auto max-h-96">
                  {result}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
