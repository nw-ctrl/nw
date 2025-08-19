import React from 'react';
import { ExternalLink } from 'lucide-react';
import { trackAffiliateConversion } from './AffiliateTracker';

const AffiliateLink = ({ 
  href, 
  children, 
  className = '', 
  product = '', 
  commission = 0,
  ...props 
}) => {
  const handleClick = () => {
    // Track the affiliate click
    trackAffiliateConversion('click', commission);
    
    // Track specific product if provided
    if (product) {
      trackAffiliateConversion('product_click', commission);
      console.log(`Affiliate click tracked for product: ${product}`);
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center space-x-1 text-blue-400 hover:text-blue-300 transition-colors duration-300 ${className}`}
      onClick={handleClick}
      {...props}
    >
      <span>{children}</span>
      <ExternalLink className="h-3 w-3" />
    </a>
  );
};

export default AffiliateLink;

