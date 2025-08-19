import React from 'react';
import { motion } from 'framer-motion';
import { 
  Lightbulb, 
  Search, 
  Archive, 
  TrendingUp, 
  ArrowRight,
  Sparkles,
  Zap,
  Database
} from 'lucide-react';
import GlassCard from './GlassCard';
import '../App.css';

const Solutions = () => {
  const solutions = [
    {
      icon: Lightbulb,
      title: 'Idea → Process Simulator',
      description: 'Transform your business ideas into animated process maps and flowcharts with AI-powered visualization.',
      features: ['Mind Map Generation', 'Process Animation', 'Export Options'],
      color: 'from-yellow-400 to-orange-500',
      delay: 0.1
    },
    {
      icon: Search,
      title: 'Product Price Scout',
      description: 'Find the best deals across Australian retailers with real-time price comparison and availability tracking.',
      features: ['Multi-retailer Search', 'Price Alerts', 'Deal Verification'],
      color: 'from-green-400 to-blue-500',
      delay: 0.2
    },
    {
      icon: Archive,
      title: 'Website Archiver',
      description: 'Capture and preserve entire websites up to 3 levels deep with complete asset downloading.',
      features: ['Deep Site Crawling', 'Asset Preservation', 'Zip Export'],
      color: 'from-purple-400 to-pink-500',
      delay: 0.3
    },
    {
      icon: TrendingUp,
      title: 'OzBargain Deal Analyzer',
      description: 'Smart deal tracking with historical price analysis and Amazon price history integration.',
      features: ['Deal Tracking', 'Price History', 'Smart Alerts'],
      color: 'from-red-400 to-yellow-500',
      delay: 0.4
    }
  ];

  return (
    <section id="solutions" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800"></div>
      <div className="absolute inset-0">
        <div className="w-full h-full bg-repeat opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <GlassCard className="inline-flex items-center space-x-2 px-4 py-2 text-sm">
              <Zap className="h-4 w-4 text-blue-400" />
              <span className="text-white/80">AI-Powered Tools</span>
            </GlassCard>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Smart <span className="gradient-text">Solutions</span>
          </h2>
          
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Discover our suite of intelligent tools designed to automate, analyze, and optimize your business processes.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {solutions.map((solution, index) => {
            const IconComponent = solution.icon;
            return (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: solution.delay }}
                viewport={{ once: true }}
              >
                <GlassCard className="h-full group">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${solution.color} shadow-lg`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-2 group-hover:gradient-text transition-all duration-300">
                        {solution.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed">
                        {solution.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-6">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Sparkles className="h-4 w-4 text-blue-400" />
                        <span className="text-white/80 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <motion.button
                    className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors duration-300 font-medium"
                    whileHover={{ x: 5 }}
                  >
                    <span>Try Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <GlassCard className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Database className="h-12 w-12 text-purple-400" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-white/80 mb-8 text-lg">
              Join hundreds of businesses already using NextWave's intelligent automation solutions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <motion.button
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Start Free Trial</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>
              <motion.button
                className="glass text-white px-8 py-3 rounded-xl font-semibold border border-white/20"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Demo
              </motion.button>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};

export default Solutions;

