import React, { useEffect } from 'react';

const AffiliateTracker = () => {
  useEffect(() => {
    // Initialize affiliate tracking
    const initializeTracking = () => {
      // Check for existing affiliate cookie
      const affiliateId = getCookie('affiliate_id');
      const referrer = document.referrer;
      const urlParams = new URLSearchParams(window.location.search);
      const refParam = urlParams.get('ref');

      // Set affiliate ID if not already set
      if (!affiliateId && (refParam || referrer)) {
        const newAffiliateId = refParam || generateAffiliateId(referrer);
        setCookie('affiliate_id', newAffiliateId, 30); // 30 days
        
        // Track the referral
        trackAffiliateVisit(newAffiliateId);
      }
    };

    initializeTracking();
  }, []);

  const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
  };

  const setCookie = (name, value, days) => {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
  };

  const generateAffiliateId = (referrer) => {
    // Generate a simple affiliate ID based on referrer
    const domain = new URL(referrer).hostname;
    return `ref_${domain.replace(/\./g, '_')}_${Date.now()}`;
  };

  const trackAffiliateVisit = async (affiliateId) => {
    try {
      // In a real implementation, this would send data to your backend
      console.log('Tracking affiliate visit:', affiliateId);
      
      // Store in localStorage for demo purposes
      const visits = JSON.parse(localStorage.getItem('affiliate_visits') || '[]');
      visits.push({
        affiliateId,
        timestamp: new Date().toISOString(),
        page: window.location.pathname,
        userAgent: navigator.userAgent
      });
      localStorage.setItem('affiliate_visits', JSON.stringify(visits));
    } catch (error) {
      console.error('Error tracking affiliate visit:', error);
    }
  };

  // This component doesn't render anything visible
  return null;
};

// Utility function to track affiliate conversions
export const trackAffiliateConversion = (action, value = 0) => {
  const affiliateId = getCookie('affiliate_id');
  
  if (affiliateId) {
    try {
      // In a real implementation, this would send conversion data to your backend
      console.log('Tracking affiliate conversion:', { affiliateId, action, value });
      
      // Store in localStorage for demo purposes
      const conversions = JSON.parse(localStorage.getItem('affiliate_conversions') || '[]');
      conversions.push({
        affiliateId,
        action,
        value,
        timestamp: new Date().toISOString(),
        page: window.location.pathname
      });
      localStorage.setItem('affiliate_conversions', JSON.stringify(conversions));
    } catch (error) {
      console.error('Error tracking affiliate conversion:', error);
    }
  }
};

// Utility function to get cookie (for use in other components)
const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
};

export default AffiliateTracker;

