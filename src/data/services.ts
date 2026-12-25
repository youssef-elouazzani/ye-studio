export interface ServicePackage {
  id: string;
  name: string;
  tagline: string;
  price: string;
  billingNote: string;
  turnaround: string;
  recommended?: boolean;
  deliverables: string[];
  idealFor: string;
  whatsappText: string;
}

export const WHATSAPP_NUMBER = '212660646391';
export const WHATSAPP_URL =
  'https://wa.me/212660646391?text=Salam%20Youssef%2C%20bghit%20nsewel%20ala%20YE%20Studio';

export function buildWhatsAppUrl(_message?: string): string {
  return WHATSAPP_URL;
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'ai-video',
    name: 'AI Video Production',
    tagline: 'Cinema-grade Seedance sequences directed with real lens movement and atmospheric depth.',
    price: '$240',
    billingNote: 'per short campaign (up to 45s)',
    turnaround: '4–5 business days',
    recommended: true,
    deliverables: [
      'Storyboarding & shot-list prompt architecture',
      '4 to 6 continuous Seedance motion shots (9:16 or 16:9)',
      'Color-matched film grain grading & seamless cuts',
      'Delivered with the custom prompts used for your brand',
      '2 focused revision rounds included',
    ],
    idealFor: 'Product launches, brand teasers, narrative drama series pilots, and music visuals.',
    whatsappText:
      'Hello Youssef, I am interested in the AI Video Production package ($240) at YE Studio. Let us discuss my project brief.',
  },
  {
    id: 'ai-photography',
    name: 'AI Photography Direction',
    tagline: 'Studio macro products, architectural visuals, and editorial portraits that resist the synthetic look.',
    price: '$150',
    billingNote: 'per visual set (8 final frames)',
    turnaround: '2–3 business days',
    deliverables: [
      'Creative lighting & lens reference moodboard',
      '8 high-resolution stills via Nano Banana & Picsart AI',
      'Matched 4:5, 1:1, and 9:16 export crops',
      'Clean retouching for realistic glass, fabric, and skin',
      'Full commercial usage rights + negative prompt sheet',
    ],
    idealFor: 'Fragrance, coffee & beverage brands, lookbooks, landing page heroes, and ad creatives.',
    whatsappText:
      'Hello Youssef, I would like to book the AI Photography Direction package ($150) at YE Studio.',
  },
  {
    id: 'reels-hooks',
    name: 'Reels Hooks Sprint',
    tagline: 'Scroll-stopping vertical opening sequences built to lift 3-second retention across Instagram and TikTok.',
    price: '$95',
    billingNote: 'pack of 5 vertical hooks',
    turnaround: '48 hours',
    deliverables: [
      '5 distinct 9:16 motion hooks engineered for fast retention',
      'Safe-zone framing tailored for captions and UI overlays',
      'Recommended foley sound & cut-point cues',
      'Reusable prompt template customized to your niche',
      '1 tweak pass on pacing or color mood',
    ],
    idealFor: 'Creators, agencies, e-commerce advertisers, and social teams shipping weekly video.',
    whatsappText:
      'Hello Youssef, I want to order the Reels Hooks Sprint ($95 for 5 hooks) from YE Studio.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brief & Visual Reference',
    description:
      'Share your product, mood references, target ratio, and channel via WhatsApp or the Contact page.',
  },
  {
    step: '02',
    title: 'Lighting & Prompt Architecture',
    description:
      'We build custom camera-led prompts with lens specs, negative constraints, and tested model pairings.',
  },
  {
    step: '03',
    title: 'Generation, Polish & Delivery',
    description:
      'Final frames are selected, graded for natural film texture, and delivered ready to publish with full usage rights.',
  },
];
