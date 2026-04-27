/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { AdSize, AdCampaign } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BannerProps {
  size: AdSize;
  campaign: AdCampaign;
}

export const Banner: React.FC<BannerProps> = ({ size, campaign }) => {
  const { copy, imageUrl, primaryColor, secondaryColor, textColor } = campaign;
  
  // Custom font sizing based on banner dimensions
  const baseSize = Math.min(size.width, size.height);
  const headlineSize = Math.max(14, baseSize * 0.1);
  const subSize = Math.max(10, baseSize * 0.05);

  const isTall = size.height > size.width;
  const isWide = size.width > size.height * 2;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative overflow-hidden shadow-2xl border border-white/10 group cursor-default"
      style={{
        width: size.width,
        height: size.height,
        backgroundColor: primaryColor,
      }}
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={imageUrl}
          alt={campaign.productName}
          className="w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div 
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" 
          style={{ opacity: 0.6 }}
        />
      </div>

      {/* Content Container */}
      <div className={cn(
        "absolute inset-0 p-4 flex flex-col z-10",
        isTall ? "justify-between" : "justify-center",
        isWide ? "flex-row items-center gap-6" : ""
      )}>
        <div className={cn(
          "flex flex-col",
          isWide ? "flex-1" : ""
        )}>
           {/* Tagline */}
           <span 
            className="uppercase tracking-[0.2em] font-medium opacity-80 mb-1"
            style={{ color: secondaryColor, fontSize: Math.max(8, baseSize * 0.03) }}
          >
            {copy.tagline}
          </span>

          {/* Headline */}
          <h2 
            className="font-display font-bold leading-[1.1] mb-2 drop-shadow-lg"
            style={{ color: textColor, fontSize: headlineSize }}
          >
            {copy.headline}
          </h2>

          {/* Subheadline - Only show if enough height */}
          {size.height > 120 && (
            <p 
              className="opacity-90 font-light leading-tight mb-4 max-w-[90%]"
              style={{ color: textColor, fontSize: subSize }}
            >
              {copy.subheadline}
            </p>
          )}
        </div>

        {/* CTA Button */}
        <div className={cn(
          "flex items-center",
          isWide ? "ml-auto" : ""
        )}>
          <button
            className="px-4 py-2 font-bold uppercase tracking-wider transition-all hover:brightness-110 active:scale-95 shadow-lg"
            style={{ 
              backgroundColor: secondaryColor, 
              color: textColor,
              fontSize: Math.max(10, baseSize * 0.04),
              borderRadius: '2px'
            }}
          >
            {copy.cta}
          </button>
        </div>
      </div>

      {/* Decorative Accents */}
      <div 
        className="absolute bottom-0 right-0 w-8 h-8 opacity-20 pointer-events-none"
        style={{ borderRight: `2px solid ${secondaryColor}`, borderBottom: `2px solid ${secondaryColor}` }}
      />
      <div 
        className="absolute top-0 left-0 w-8 h-8 opacity-20 pointer-events-none"
        style={{ borderTop: `2px solid ${secondaryColor}`, borderLeft: `2px solid ${secondaryColor}` }}
      />
    </motion.div>
  );
};
