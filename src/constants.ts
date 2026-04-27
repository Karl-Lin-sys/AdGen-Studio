/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AdSize } from './types';

export const AD_SIZES: AdSize[] = [
  { id: 'medium-rectangle', name: 'Medium Rectangle', width: 300, height: 250, aspectRatio: '4:3' },
  { id: 'leaderboard', name: 'Leaderboard', width: 728, height: 90, aspectRatio: '8:1' },
  { id: 'wide-skyscraper', name: 'Wide Skyscraper', width: 160, height: 600, aspectRatio: '1:4' },
  { id: 'large-mobile-banner', name: 'Large Mobile Banner', width: 320, height: 100, aspectRatio: '4:1' },
  { id: 'half-page', name: 'Half Page', width: 300, height: 600, aspectRatio: '1:2' },
  { id: 'large-rectangle', name: 'Large Rectangle', width: 336, height: 280, aspectRatio: '4:3' },
];

export const DEFAULT_AD_VALUES = {
  headline: "Elevate Your Experience",
  subheadline: "Discover the future of quality and innovation.",
  cta: "Shop Now",
  tagline: "Quality You Can Trust",
  primaryColor: "#0F172A",
  secondaryColor: "#3B82F6",
  textColor: "#FFFFFF",
};
