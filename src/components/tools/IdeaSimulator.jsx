import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Download, Loader, Sparkles } from 'lucide-react';
import GlassCard from '../GlassCard';
import '../App.css';

const IdeaSimulator = () => {
  const [idea, setIdea] = useState('');
  const [outputFormat, setOutputFormat] = useState('mindmap');
  const [depth, setDepth] = useState('detailed');
  const [style, setStyle] = useState('professional');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState(null);

  const handleGenerate = async () => {
    if (!idea.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate API call
    setTimeout(() => {
      setResult({
        svg: `<svg width="400" height="300" viewBox="0 0 400 300">
          <rect width="400" height="300" fill="#1e293b" rx="10"/>
          <circle cx="200" cy="150" r="40" fill="#3b82f6" opacity="0.8"/>
          <text x="200" y="155" text-anchor="middle" fill="white" font-size="12">Core Idea</text>
          <circle cx="100" cy="100" r="25" fill="#10b981" opacity="0.8"/>
          <text x="100" y="105" text-anchor="middle" fill="white" font-size="10">Step 1</text>
          <circle cx="300" cy="100" r="25" fill="#f59e0b" opacity="0.8"/>
          <text x="300" y="105" text-anchor="middle" fill="white" font-size="10">Step 2</text>
          <circle cx="100" cy="200" r="25" fill="#ef4444" opacity="0.8"/>
          <text x="100" y="205" text-anchor="middle" fill="white" font-size="10">Step 3</text>
          <circle cx="300" cy="200" r="25" fill="#8b5cf6" opacity="0.8"/>
          <text x="300" y="205" text-anchor="middle" fill="white" font-size="10">Step 4</text>
          <line x1="200" y1="150" x2="100" y2="100" stroke="#64748b" stroke-width="2"/>
          <line x1="200" y1="150" x2="300" y2="100" stroke="#64748b" stroke-width="2"/>
          <line x1="200" y1="150" x2="100" y2="200" stroke="#64748b" stroke-width="2"/>
          <line x1="200" y1="150" x2="300" y2="200" stroke="#64748b" stroke-width="2"/>
        </svg>`,
        title: `Process Map: ${idea}`
      });
      setIsGenerating(false);
    }, 3000);
  };

  const handleDownload = () => {
    if (!result) return;
    
    const blob = new Blob([result.svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${idea.replace(/\s+/g, '_')}_process_map.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <GlassCard className="inline-flex items-center space-x-2 px-4 py-2 text-sm">
              <Lightbulb className="h-4 w-4 text-yellow-400" />
              <span className="text-white/80">AI-Powered Visualization</span>
            </GlassCard>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Idea → <span className="gradient-text">Process Simulator</span>
          </h1>
          
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Transform your business ideas into animated process maps and flowcharts with AI-powered visualization.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <GlassCard>
              <h2 className="text-2xl font-semibold text-white mb-6">Describe Your Idea</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Business Idea or Concept
                  </label>
                  <textarea
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    placeholder="e.g., Launch an eco-friendly sneaker brand"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Output Format
                    </label>
                    <select
                      value={outputFormat}
                      onChange={(e) => setOutputFormat(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                    >
                      <option value="mindmap">Mind Map</option>
                      <option value="flowchart">Flowchart</option>
                      <option value="animation">Process Animation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Depth
                    </label>
                    <select
                      value={depth}
                      onChange={(e) => setDepth(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                    >
                      <option value="simple">Simple</option>
                      <option value="detailed">Detailed</option>
                      <option value="comprehensive">Comprehensive</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Style
                    </label>
                    <select
                      value={style}
                      onChange={(e) => setStyle(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
                    >
                      <option value="professional">Professional</option>
                      <option value="creative">Creative</option>
                      <option value="technical">Technical</option>
                    </select>
                  </div>
                </div>

                <motion.button
                  onClick={handleGenerate}
                  disabled={!idea.trim() || isGenerating}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isGenerating ? (
                    <>
                      <Loader className="h-5 w-5 animate-spin" />
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      <span>Generate Process Map</span>
                    </>
                  )}
                </motion.button>
              </div>
            </GlassCard>
          </motion.div>

          {/* Output Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <GlassCard>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-white">Generated Process Map</h2>
                {result && (
                  <motion.button
                    onClick={handleDownload}
                    className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Download className="h-4 w-4" />
                    <span>Download SVG</span>
                  </motion.button>
                )}
              </div>

              <div className="bg-white/5 rounded-lg p-6 min-h-[400px] flex items-center justify-center">
                {isGenerating ? (
                  <div className="text-center">
                    <Loader className="h-12 w-12 text-blue-400 animate-spin mx-auto mb-4" />
                    <p className="text-white/70">Creating your process map...</p>
                  </div>
                ) : result ? (
                  <div className="w-full">
                    <div 
                      className="w-full max-w-md mx-auto"
                      dangerouslySetInnerHTML={{ __html: result.svg }}
                    />
                    <p className="text-center text-white/80 mt-4 font-medium">{result.title}</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <Lightbulb className="h-12 w-12 text-white/30 mx-auto mb-4" />
                    <p className="text-white/50">Enter your idea and click generate to see the magic!</p>
                  </div>
                )}
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12"
        >
          <GlassCard>
            <h3 className="text-xl font-semibold text-white mb-6 text-center">Key Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-white font-medium mb-2">AI-Powered Analysis</h4>
                <p className="text-white/70 text-sm">Advanced AI breaks down your idea into actionable steps and processes.</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Lightbulb className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-white font-medium mb-2">Multiple Formats</h4>
                <p className="text-white/70 text-sm">Choose from mind maps, flowcharts, or animated process visualizations.</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Download className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-white font-medium mb-2">Export Ready</h4>
                <p className="text-white/70 text-sm">Download your process maps as SVG or PNG for presentations and documentation.</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};

export default IdeaSimulator;

