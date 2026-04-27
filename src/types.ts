/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AdSize {
  id: string;
  name: string;
  width: number;
  height: number;
  aspectRatio: string;
}

export interface AdCopy {
  headline: string;
  subheadline: string;
  cta: string;
  tagline: string;
}

export interface AdCampaign {
  productName: string;
  description: string;
  url: string;
  copy: AdCopy;
  imageUrl: string;
  primaryColor: string;
  secondaryColor: string;
  textColor: string;
}
