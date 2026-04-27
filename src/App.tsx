/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Layout, Globe, ArrowRight, Loader2, Download, Layers } from 'lucide-react';
import { AD_SIZES, DEFAULT_AD_VALUES } from './constants';
import { AdCampaign } from './types';
import { generateAdContent, generateProductImage } from './services/geminiService';
import { Banner } from './components/Banner';

export default function App() {
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [campaign, setCampaign] = useState<AdCampaign | null>(null);
  const [status, setStatus] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName || !description) return;

    setIsGenerating(true);
    setStatus('Analyzing product details...');
    try {
      // Step 1: Generate Ad Copy and Style
      const adData = await generateAdContent(productName, description);
      
      setStatus('Composing visual assets...');
      // Step 2: Generate Product Image
      const imageUrl = await generateProductImage(adData.imageUrl as string);
      
      const fullCampaign: AdCampaign = {
        ...adData as AdCampaign,
        url,
        imageUrl,
      };

      setCampaign(fullCampaign);
      setStatus('Rendering banners...');
      setTimeout(() => {
        setIsGenerating(false);
        setStatus('');
      }, 1000);
    } catch (error) {
      console.error(error);
      alert('Failed to generate ad. Please try again.');
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex font-sans selection:bg-blue-500/30">
      {/* Sidebar */}
      <aside className="w-80 border-r border-white/5 bg-black/40 backdrop-blur-xl p-8 flex flex-col gap-8 fixed h-full z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Layers className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-display font-bold tracking-tight">AdGen Studio</h1>
        </div>

        <form onSubmit={handleGenerate} className="flex flex-col gap-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Product Name</label>
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="e.g. Lumos Smart Watch"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors placeholder:text-white/20"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Product Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What makes your product special?"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors h-32 resize-none placeholder:text-white/20"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Landing Page URL</label>
            <div className="relative">
              <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-11 pr-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors placeholder:text-white/20"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isGenerating}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-white/10 disabled:text-white/30 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2 group mt-4 overflow-hidden relative"
          >
            {isGenerating ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <span>Generate Banners</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full"
              animate={isGenerating ? { translateX: ['100%', '-100%'] } : {}}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
          </button>
        </form>

        <div className="mt-auto pt-8 border-t border-white/5 space-y-4">
          <div className="flex items-center gap-3 text-white/40">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs">Powered by Gemini Pro Vision</span>
          </div>
          <div className="flex items-center gap-3 text-white/40">
            <Layout className="w-4 h-4" />
            <span className="text-xs">All standard sizes supported</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-80 p-12 bg-grid-white/[0.02]">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">Campaign Canvas</h2>
            <p className="text-white/40">Preview your generated assets across all standard ad formats.</p>
          </div>
          
          {campaign && (
            <button className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors text-sm font-medium">
              <Download className="w-4 h-4" />
              Export Assets
            </button>
          )}
        </header>

        <div className="relative">
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-32 text-center"
              >
                <div className="relative w-24 h-24 mb-8">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 border-2 border-dashed border-blue-500/30 rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                  </div>
                </div>
                <h3 className="text-xl font-medium mb-2">{status}</h3>
                <p className="text-white/40 animate-pulse">Our AI is hand-crafting your professional banners...</p>
              </motion.div>
            ) : campaign ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="columns-1 md:columns-2 xl:columns-3 gap-8 space-y-8"
              >
                {AD_SIZES.map((size) => (
                  <div key={size.id} className="break-inside-avoid flex flex-col gap-3">
                    <div className="flex items-center justify-between px-1">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-white/30">{size.name}</span>
                      <span className="text-[10px] text-white/20">{size.width} × {size.height}</span>
                    </div>
                    <Banner size={size} campaign={campaign} />
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-48 text-center border border-dashed border-white/10 rounded-3xl"
              >
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                  <Sparkles className="w-10 h-10 text-white/20" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Build your first campaign</h3>
                <p className="max-w-md text-white/40 px-8">
                  Enter your product details on the left and watch as we generate a cohesive visual campaign for you.
                </p>
                
                {/* Example Quick Start */}
                <div className="mt-8 flex gap-4">
                  <button 
                    onClick={() => {
                      setProductName('Sonic Pulse 300');
                      setDescription('The most powerful sonic toothbrush with smart AI sensors and 30-day battery life.');
                    }}
                    className="px-4 py-2 text-xs bg-white/5 hover:bg-white/10 rounded-full border border-white/5 transition-colors"
                  >
                    Try Example: Sonic Pulse
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Grid Pattern Background */}
      <style>{`
        .bg-grid-white\/\\[0\\.02\\] {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(255 255 255 / 0.02)'%3E%3Cpath d='M0 .5H31.5V32'/%3E%3C/svg%3E");
        }
      `}</style>
    </div>
  );
}

