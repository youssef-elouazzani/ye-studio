export type MotionEffect = 'rain' | 'dust' | 'caustics' | 'mist' | 'steam' | 'light';
export type CameraMotion = 'dolly' | 'pan' | 'tilt';

export interface ShowcaseItem {
  id: string;
  title: string;
  model: 'Seedance' | 'Nano Banana' | 'Picsart AI';
  ratio: string;
  lens: string;
  year: string;
  durationSec: number;
  durationLabel: string;
  category: string;
  image: string;
  alt: string;
  caption: string;
  linkedPromptId: string;
  effect: MotionEffect;
  cameraMotion: CameraMotion;
  layoutSpan: 'wide' | 'tall' | 'standard';
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'show-rain-alley',
    title: 'Nocturne Alley in Amber Rain',
    model: 'Seedance',
    ratio: '16:9 / 9:16',
    lens: '35mm Anamorphic',
    year: '2026',
    durationSec: 12,
    durationLabel: '00:12',
    category: 'Video Still',
    image: '/src/assets/images/hero_cinema_street_1798179047471.jpg',
    alt: 'Wet cobblestone European alley at night under warm amber tungsten lamps',
    caption:
      'Single continuous dolly-forward sequence graded around deep slate shadows, drifting alley rain, and practical tungsten reflections.',
    linkedPromptId: 'midnight-alley-tracking',
    effect: 'rain',
    cameraMotion: 'dolly',
    layoutSpan: 'wide',
  },
  {
    id: 'show-coastal-reel',
    title: 'Basalt Cliff Cold Open',
    model: 'Seedance',
    ratio: '9:16',
    lens: '24mm Aerial',
    year: '2026',
    durationSec: 9,
    durationLabel: '00:09',
    category: 'Reels Hook',
    image: '/src/assets/images/coastal_cliff_reel_1798179049546.jpg',
    alt: 'Vertical aerial view of Atlantic surf striking dark basalt cliffs beneath an amber dusk horizon',
    caption:
      'High-retention vertical aerial dive capturing twilight sea mist breaking across dark volcanic rock ridges.',
    linkedPromptId: 'atlantic-cliff-hook',
    effect: 'mist',
    cameraMotion: 'tilt',
    layoutSpan: 'tall',
  },
  {
    id: 'show-desert-coupe',
    title: 'South Canyon Dusk Run',
    model: 'Seedance',
    ratio: '4:5',
    lens: '50mm Panavision',
    year: '2026',
    durationSec: 14,
    durationLabel: '00:14',
    category: 'Drama Series',
    image: '/src/assets/images/desert_drama_frame_1798179049920.jpg',
    alt: 'Matte vintage dark coupe raising amber dust along a winding canyon highway',
    caption:
      'Opening episode sequence crafted for serialized storytelling with low golden-hour side lighting and trailing ochre dust.',
    linkedPromptId: 'atlas-canyon-chase',
    effect: 'dust',
    cameraMotion: 'pan',
    layoutSpan: 'standard',
  },
  {
    id: 'show-perfume-macro',
    title: 'Fluted Amber Glass Study',
    model: 'Nano Banana',
    ratio: '1:1',
    lens: '90mm Macro',
    year: '2026',
    durationSec: 10,
    durationLabel: '00:10',
    category: 'Macro',
    image: '/src/assets/images/amber_perfume_macro_1798179049780.jpg',
    alt: 'Amber fluted glass perfume bottle on wet charcoal slate with suspended golden water droplets',
    caption:
      'Backlit caustic refraction test balancing sharp airborne water droplets against wet slate texture.',
    linkedPromptId: 'amber-flacon-caustics',
    effect: 'caustics',
    cameraMotion: 'dolly',
    layoutSpan: 'standard',
  },
  {
    id: 'show-espresso-pour',
    title: 'Velvet Crema Study',
    model: 'Nano Banana',
    ratio: '4:5 / 1:1',
    lens: '100mm Macro',
    year: '2026',
    durationSec: 11,
    durationLabel: '00:11',
    category: 'Commercial',
    image: '/src/assets/images/espresso_pour_commercial_1798179050312.jpg',
    alt: 'High-speed macro espresso pour into ribbed smoked glass with golden backlit steam',
    caption:
      'Commercial hero motion plate freezing silky espresso viscosity and warm vapor curls in negative space.',
    linkedPromptId: 'espresso-crema-pour',
    effect: 'steam',
    cameraMotion: 'tilt',
    layoutSpan: 'wide',
  },
  {
    id: 'show-subway-loop',
    title: 'Midnight Subway Flicker',
    model: 'Seedance',
    ratio: '9:16',
    lens: '35mm Anamorphic',
    year: '2026',
    durationSec: 15,
    durationLabel: '00:15',
    category: 'Photography',
    image: '/src/assets/images/subway_flicker_loop_1798180367587.jpg',
    alt: 'Commuter resting against a rain-spotted subway window with passing warm amber tunnel lights',
    caption:
      'Rhythmic tunnel light flicker across rain-streaked glass, built for seamless vertical looping.',
    linkedPromptId: 'subway-pass-transition',
    effect: 'light',
    cameraMotion: 'pan',
    layoutSpan: 'tall',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  outcome: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'Swapping our ad-libbed prompts for Youssef’s Seedance structure cut our regeneration rounds in half and finally gave our fragrance teaser believable glass physics.',
    name: 'Karim Benjelloun',
    role: 'Creative Director',
    organization: 'Atelier Dar Oud',
    outcome: '48% faster launch turnaround',
  },
  {
    id: 'test-2',
    quote:
      'The Reels Hooks Sprint gave us five vertical openers that looked like real drone footage. Our three-second hold rate jumped cleanly within the first week of posting.',
    name: 'Sofia El Idrissi',
    role: 'Short-Form Lead',
    organization: 'Marsa Digital Studio',
    outcome: '68% average 3s hook retention',
  },
  {
    id: 'test-3',
    quote:
      'The Nano Banana vs Picsart AI breakdown alone saved our studio days of guesswork. Every prompt in the Vault behaves like an actual cinematographer’s shot sheet.',
    name: 'Daniel Moreau',
    role: 'Commercial Producer',
    organization: 'Nordic Frame House',
    outcome: 'Adopted across 6 client pitches',
  },
];
