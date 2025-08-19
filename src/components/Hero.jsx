import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Brain, Zap } from 'lucide-react';
import GlassCard from './GlassCard';
import '../App.css';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full bg-repeat" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 floating-animation">
        <div className="w-20 h-20 rounded-full bg-blue-500/20 blur-xl"></div>
      </div>
      <div className="absolute bottom-20 right-10 floating-animation" style={{ animationDelay: '2s' }}>
        <div className="w-32 h-32 rounded-full bg-purple-500/20 blur-xl"></div>
      </div>
      <div className="absolute top-1/2 left-1/4 floating-animation" style={{ animationDelay: '4s' }}>
        <div className="w-16 h-16 rounded-full bg-cyan-500/20 blur-xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="flex items-center justify-center mb-6">
            <GlassCard className="inline-flex items-center space-x-2 px-4 py-2 text-sm">
              <Sparkles className="h-4 w-4 text-yellow-400" />
              <span className="text-white/80">AI-Powered Solutions</span>
            </GlassCard>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            NextWave
            <br />
            <span className="gradient-text">Intelligent Automation</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto leading-relaxed">
            We build smart solutions that automate workflows, extract insights, 
            and simulate complex processes for businesses and innovators.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16"
        >
          <motion.button
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center space-x-2 shadow-2xl"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.3)' }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Explore AI Tools</span>
            <ArrowRight className="h-5 w-5" />
          </motion.button>
          
          <motion.button
            className="glass text-white px-8 py-4 rounded-xl font-semibold text-lg border border-white/20"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Watch Demo
          </motion.button>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          <GlassCard className="text-center">
            <Brain className="h-12 w-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">AI Consulting</h3>
            <p className="text-white/70">Strategic AI implementation and optimization for your business processes.</p>
          </GlassCard>
          
          <GlassCard className="text-center">
            <Zap className="h-12 w-12 text-purple-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Process Automation</h3>
            <p className="text-white/70">Streamline workflows with intelligent automation solutions.</p>
          </GlassCard>
          
          <GlassCard className="text-center">
            <Sparkles className="h-12 w-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Data Intelligence</h3>
            <p className="text-white/70">Extract meaningful insights from complex data patterns.</p>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

