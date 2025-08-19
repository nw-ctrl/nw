import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Loader, ExternalLink, Star, TrendingDown } from 'lucide-react';
import GlassCard from '../GlassCard';
import AffiliateLink from '../AffiliateLink';
import '../App.css';

const PriceScout = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    
    // Simulate API call with mock data
    setTimeout(() => {
      const mockResults = [
        {
          id: 1,
          name: searchQuery,
          retailer: 'Amazon AU',
          price: 299.99,
          originalPrice: 349.99,
          availability: 'In Stock',
          rating: 4.5,
          reviews: 1234,
          link: 'https://amazon.com.au/dp/example?tag=nextwave-20',
          image: 'https://via.placeholder.com/100x100?text=Product',
          commission: 15.00,
          badge: 'Best Price'
        },
        {
          id: 2,
          name: searchQuery,
          retailer: 'JB Hi-Fi',
          price: 319.00,
          originalPrice: 349.99,
          availability: 'In Stock',
          rating: 4.3,
          reviews: 856,
          link: 'https://jbhifi.com.au/example?ref=nextwave',
          image: 'https://via.placeholder.com/100x100?text=Product',
          commission: 8.50,
          badge: null
        },
        {
          id: 3,
          name: searchQuery,
          retailer: 'Officeworks',
          price: 325.50,
          originalPrice: 349.99,
          availability: 'Limited Stock',
          rating: 4.2,
          reviews: 432,
          link: 'https://officeworks.com.au/example?affiliate=nextwave',
          image: 'https://via.placeholder.com/100x100?text=Product',
          commission: 5.25,
          badge: null
        },
        {
          id: 4,
          name: searchQuery,
          retailer: 'The Good Guys',
          price: 339.00,
          originalPrice: 349.99,
          availability: 'In Stock',
          rating: 4.1,
          reviews: 298,
          link: 'https://thegoodguys.com.au/example?ref=nextwave',
          image: 'https://via.placeholder.com/100x100?text=Product',
          commission: 7.80,
          badge: null
        }
      ];
      
      setResults(mockResults);
      setIsSearching(false);
    }, 2000);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD'
    }).format(price);
  };

  const calculateSavings = (price, originalPrice) => {
    if (!originalPrice || originalPrice <= price) return 0;
    return ((originalPrice - price) / originalPrice * 100).toFixed(0);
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
              <Search className="h-4 w-4 text-green-400" />
              <span className="text-white/80">Price Comparison Engine</span>
            </GlassCard>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Product <span className="gradient-text">Price Scout</span>
          </h1>
          
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Find the best deals across Australian retailers with real-time price comparison and availability tracking.
          </p>
        </motion.div>

        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <GlassCard>
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
              <div className="flex-1">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter product name (e.g., Dyson V12 Detect Slim)"
                  className="w-full px-6 py-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 text-lg"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <motion.button
                onClick={handleSearch}
                disabled={!searchQuery.trim() || isSearching}
                className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed min-w-[150px]"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSearching ? (
                  <>
                    <Loader className="h-5 w-5 animate-spin" />
                    <span>Searching...</span>
                  </>
                ) : (
                  <>
                    <Search className="h-5 w-5" />
                    <span>Find Deals</span>
                  </>
                )}
              </motion.button>
            </div>
          </GlassCard>
        </motion.div>

        {/* Results Section */}
        {results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <GlassCard>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-white">Price Comparison Results</h2>
                <div className="text-sm text-white/70">
                  Found {results.length} retailers • Updated just now
                </div>
              </div>

              <div className="space-y-4">
                {results.map((result, index) => (
                  <motion.div
                    key={result.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white/5 rounded-lg p-6 hover:bg-white/10 transition-all duration-300"
                  >
                    <div className="flex items-center space-x-6">
                      {/* Product Image */}
                      <div className="w-20 h-20 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <img 
                          src={result.image} 
                          alt={result.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-1">{result.retailer}</h3>
                            <div className="flex items-center space-x-2">
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                <span className="text-white/80 text-sm">{result.rating}</span>
                                <span className="text-white/60 text-sm">({result.reviews} reviews)</span>
                              </div>
                              {result.badge && (
                                <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                                  {result.badge}
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className="flex items-center space-x-2">
                              <span className="text-2xl font-bold text-white">{formatPrice(result.price)}</span>
                              {result.originalPrice > result.price && (
                                <div className="text-right">
                                  <div className="text-white/50 line-through text-sm">{formatPrice(result.originalPrice)}</div>
                                  <div className="flex items-center text-green-400 text-sm">
                                    <TrendingDown className="h-3 w-3 mr-1" />
                                    {calculateSavings(result.price, result.originalPrice)}% off
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <span className={`text-sm px-2 py-1 rounded ${
                              result.availability === 'In Stock' 
                                ? 'bg-green-500/20 text-green-400' 
                                : 'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {result.availability}
                            </span>
                            <span className="text-white/60 text-sm">
                              Earn {formatPrice(result.commission)} cashback
                            </span>
                          </div>
                          
                          <AffiliateLink
                            href={result.link}
                            product={result.name}
                            commission={result.commission}
                            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
                          >
                            View Deal
                          </AffiliateLink>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Affiliate Disclosure */}
              <div className="mt-6 p-4 bg-white/5 rounded-lg">
                <p className="text-white/60 text-sm">
                  <strong>Affiliate Disclosure:</strong> NextWave may earn a commission from purchases made through our affiliate links. 
                  This helps us provide free tools and services while supporting our users in finding the best deals.
                </p>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12"
        >
          <GlassCard>
            <h3 className="text-xl font-semibold text-white mb-6 text-center">Why Use Price Scout?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Search className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-white font-medium mb-2">Multi-Retailer Search</h4>
                <p className="text-white/70 text-sm">Compare prices across major Australian retailers in seconds.</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <TrendingDown className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-white font-medium mb-2">Real-Time Pricing</h4>
                <p className="text-white/70 text-sm">Get up-to-date prices and availability information.</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <ExternalLink className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-white font-medium mb-2">Direct Purchase Links</h4>
                <p className="text-white/70 text-sm">Click through to purchase directly from verified retailers.</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};

export default PriceScout;

