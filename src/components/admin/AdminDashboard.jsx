import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Edit, 
  Settings, 
  LogOut,
  Eye,
  ExternalLink
} from 'lucide-react';
import GlassCard from '../GlassCard';
import '../App.css';

const AdminDashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [analytics, setAnalytics] = useState({
    visits: 0,
    conversions: 0,
    revenue: 0,
    affiliateClicks: 0
  });

  useEffect(() => {
    // Load analytics data from localStorage
    const visits = JSON.parse(localStorage.getItem('affiliate_visits') || '[]');
    const conversions = JSON.parse(localStorage.getItem('affiliate_conversions') || '[]');
    
    const revenue = conversions.reduce((sum, conv) => sum + (conv.value || 0), 0);
    const affiliateClicks = conversions.filter(conv => conv.action === 'click').length;

    setAnalytics({
      visits: visits.length,
      conversions: conversions.length,
      revenue,
      affiliateClicks
    });
  }, []);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'content', label: 'Content', icon: Edit },
    { id: 'affiliate', label: 'Affiliate', icon: DollarSign },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlassCard className="text-center">
          <Users className="h-8 w-8 text-blue-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-white mb-1">{analytics.visits}</h3>
          <p className="text-white/70 text-sm">Total Visits</p>
        </GlassCard>
        
        <GlassCard className="text-center">
          <ExternalLink className="h-8 w-8 text-green-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-white mb-1">{analytics.affiliateClicks}</h3>
          <p className="text-white/70 text-sm">Affiliate Clicks</p>
        </GlassCard>
        
        <GlassCard className="text-center">
          <TrendingUp className="h-8 w-8 text-purple-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-white mb-1">{analytics.conversions}</h3>
          <p className="text-white/70 text-sm">Conversions</p>
        </GlassCard>
        
        <GlassCard className="text-center">
          <DollarSign className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-white mb-1">${analytics.revenue.toFixed(2)}</h3>
          <p className="text-white/70 text-sm">Revenue</p>
        </GlassCard>
      </div>

      {/* Recent Activity */}
      <GlassCard>
        <h3 className="text-xl font-semibold text-white mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { action: 'New visitor from Google', time: '2 minutes ago', type: 'visit' },
            { action: 'Affiliate click on Amazon link', time: '5 minutes ago', type: 'click' },
            { action: 'Price Scout tool used', time: '12 minutes ago', type: 'tool' },
            { action: 'Contact form submitted', time: '1 hour ago', type: 'contact' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <span className="text-white/80">{activity.action}</span>
              <span className="text-white/60 text-sm">{activity.time}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );

  const renderContent = () => (
    <div className="space-y-6">
      <GlassCard>
        <h3 className="text-xl font-semibold text-white mb-4">Page Management</h3>
        <div className="space-y-4">
          {[
            { name: 'Home Page', status: 'Published', lastModified: '2 days ago' },
            { name: 'Solutions Page', status: 'Published', lastModified: '1 week ago' },
            { name: 'Contact Page', status: 'Published', lastModified: '3 days ago' },
            { name: 'About Page', status: 'Draft', lastModified: '1 day ago' }
          ].map((page, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <div>
                <h4 className="text-white font-medium">{page.name}</h4>
                <p className="text-white/60 text-sm">Last modified: {page.lastModified}</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-2 py-1 rounded text-xs ${
                  page.status === 'Published' 
                    ? 'bg-green-500/20 text-green-400' 
                    : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {page.status}
                </span>
                <button className="text-blue-400 hover:text-blue-300 transition-colors duration-300">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="text-white/60 hover:text-white/80 transition-colors duration-300">
                  <Eye className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="p-4 bg-white/5 rounded-lg text-left hover:bg-white/10 transition-colors duration-300">
            <Edit className="h-6 w-6 text-blue-400 mb-2" />
            <h4 className="text-white font-medium mb-1">Create New Page</h4>
            <p className="text-white/60 text-sm">Add a new page to your website</p>
          </button>
          <button className="p-4 bg-white/5 rounded-lg text-left hover:bg-white/10 transition-colors duration-300">
            <Settings className="h-6 w-6 text-purple-400 mb-2" />
            <h4 className="text-white font-medium mb-1">Site Settings</h4>
            <p className="text-white/60 text-sm">Configure global site settings</p>
          </button>
        </div>
      </GlassCard>
    </div>
  );

  const renderAffiliate = () => (
    <div className="space-y-6">
      <GlassCard>
        <h3 className="text-xl font-semibold text-white mb-4">Affiliate Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">{analytics.affiliateClicks}</div>
            <div className="text-white/70 text-sm">Total Clicks</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">{(analytics.affiliateClicks * 0.15).toFixed(1)}%</div>
            <div className="text-white/70 text-sm">Conversion Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">${analytics.revenue.toFixed(2)}</div>
            <div className="text-white/70 text-sm">Total Earnings</div>
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="text-xl font-semibold text-white mb-4">Affiliate Partners</h3>
        <div className="space-y-4">
          {[
            { name: 'Amazon Associates', commission: '5-10%', status: 'Active', earnings: '$45.20' },
            { name: 'JB Hi-Fi Affiliate', commission: '2-5%', status: 'Active', earnings: '$23.50' },
            { name: 'Officeworks Partner', commission: '3%', status: 'Pending', earnings: '$12.80' }
          ].map((partner, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <div>
                <h4 className="text-white font-medium">{partner.name}</h4>
                <p className="text-white/60 text-sm">Commission: {partner.commission}</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-white font-medium">{partner.earnings}</div>
                  <span className={`px-2 py-1 rounded text-xs ${
                    partner.status === 'Active' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {partner.status}
                  </span>
                </div>
                <button className="text-blue-400 hover:text-blue-300 transition-colors duration-300">
                  <Settings className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <GlassCard>
        <h3 className="text-xl font-semibold text-white mb-4">Site Configuration</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Site Title</label>
            <input
              type="text"
              defaultValue="NextWave - AI Consulting & Automation Solutions"
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
            />
          </div>
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Site Description</label>
            <textarea
              rows={3}
              defaultValue="Forward-thinking consulting, data analysis, AI, and automation solutions for businesses and innovators."
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300 resize-none"
            />
          </div>
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Contact Email</label>
            <input
              type="email"
              defaultValue="hello@nextwave.au"
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
            />
          </div>
        </div>
        <div className="mt-6">
          <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium">
            Save Changes
          </button>
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="text-xl font-semibold text-white mb-4">Analytics & Tracking</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Google Analytics ID</label>
            <input
              type="text"
              placeholder="G-XXXXXXXXXX"
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-300"
            />
          </div>
          <div className="flex items-center space-x-3">
            <input type="checkbox" id="tracking" className="rounded" />
            <label htmlFor="tracking" className="text-white/80 text-sm">Enable affiliate tracking</label>
          </div>
          <div className="flex items-center space-x-3">
            <input type="checkbox" id="cookies" className="rounded" defaultChecked />
            <label htmlFor="cookies" className="text-white/80 text-sm">Cookie consent banner</label>
          </div>
        </div>
      </GlassCard>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white">NextWave Admin</h1>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 text-white/70 hover:text-white transition-colors duration-300"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64">
            <GlassCard>
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const IconComponent = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-300 ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                          : 'text-white/70 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <IconComponent className="h-5 w-5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </GlassCard>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {activeTab === 'overview' && renderOverview()}
              {activeTab === 'content' && renderContent()}
              {activeTab === 'affiliate' && renderAffiliate()}
              {activeTab === 'settings' && renderSettings()}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

