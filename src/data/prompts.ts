export type PromptCategory =
  | 'Video'
  | 'Photography'
  | 'Reels Hooks'
  | 'Drama Series'
  | 'Macro'
  | 'Commercial';

export type PromptModel = 'Seedance' | 'Nano Banana' | 'Picsart AI';
export type PromptRatio = '9:16' | '4:5' | '1:1';

export interface PromptSettings {
  cfg: string;
  steps: string;
  motionOrShutter: string;
  durationOrSeed: string;
  filmStock: string;
}

export interface PromptItem {
  id: string;
  title: string;
  category: PromptCategory;
  model: PromptModel;
  ratio: PromptRatio;
  lens: string;
  lighting: string;
  summary: string;
  promptText: string;
  negativePrompt: string;
  settings: PromptSettings;
  publishedAt: string;
  popularity: number;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  accentTone?: 'amber' | 'slate' | 'copper' | 'indigo';
}

export const PROMPT_CATEGORIES: PromptCategory[] = [
  'Video',
  'Photography',
  'Reels Hooks',
  'Drama Series',
  'Macro',
  'Commercial',
];

export const PROMPT_MODELS: PromptModel[] = ['Seedance', 'Nano Banana', 'Picsart AI'];
export const PROMPT_RATIOS: PromptRatio[] = ['9:16', '4:5', '1:1'];

export const PROMPTS_DATA: PromptItem[] = [
  {
    id: 'midnight-alley-tracking',
    title: 'Rain-Slicked Alley Tracking Shot',
    category: 'Video',
    model: 'Seedance',
    ratio: '9:16',
    lens: '35mm Anamorphic',
    lighting: 'Warm tungsten practicals',
    summary: 'Slow dolly-forward sequence through wet European cobblestones with natural atmospheric mist and halation.',
    promptText:
      'Slow handheld dolly-forward tracking shot behind a lone figure in a weathered charcoal trench coat walking down a narrow rain-slicked cobblestone alley at night. Warm amber tungsten streetlamps reflect in rippled puddles, thin low mist drifting between damp stone walls. Natural camera sway, subtle lens rain specks, Kodak Vision3 500T film grain, deep cool-slate shadows, zero artificial glow. Duration 6s, smooth continuous motion, photorealistic 24fps cinema.',
    negativePrompt:
      'neon cyberpunk colors, warped legs, jittery camera shake, floating puddles, cartoon lighting, plastic wet surfaces, text overlays, watermark, sudden jump cuts, oversharpened digital edges.',
    settings: {
      cfg: '6.5 Guidance',
      steps: '36 Steps',
      motionOrShutter: 'Motion 4/10 · 24fps',
      durationOrSeed: '6s clip · Seed lock off',
      filmStock: 'Kodak Vision3 500T',
    },
    publishedAt: '2026-12-20',
    popularity: 942,
    image: '/src/assets/images/hero_cinema_street_1798179047471.jpg',
    imageAlt: 'Rain-slicked European alley at night illuminated by warm amber streetlamps',
    featured: true,
    accentTone: 'amber',
  },
  {
    id: 'atlas-canyon-chase',
    title: 'Atlas Canyon Golden-Hour Coupe',
    category: 'Drama Series',
    model: 'Seedance',
    ratio: '4:5',
    lens: '50mm Panavision',
    lighting: 'Low golden-hour side key',
    summary: 'Episode-opener wide tracking shot following a vintage matte sedan carving through ochre canyon bends.',
    promptText:
      'Cinematic helicopter-to-car low tracking shot following a matte dark-slate 1974 coupe accelerating along a winding canyon highway in southern Morocco at last light. Plumes of amber dust trail behind the rear tires, catching low directional sunlight against steep ochre rock walls. Cool dusk slate sky hovering over distant mountains. Subtle anamorphic edge softness, natural shutter motion blur, restrained 35mm film grain, grounded drama series opening tone.',
    negativePrompt:
      'CGI glossy paint, warped wheels, floating chassis, double headlights, lens flare spam, cartoonish dust clouds, erratic lane jumping, text, license plate gibberish.',
    settings: {
      cfg: '7.0 Guidance',
      steps: '40 Steps',
      motionOrShutter: 'Motion 6/10 · 180° shutter',
      durationOrSeed: '5s clip · Seed 40182',
      filmStock: 'Kodak 2383 Print LUT',
    },
    publishedAt: '2026-12-18',
    popularity: 886,
    image: '/src/assets/images/desert_drama_frame_1798179049920.jpg',
    imageAlt: 'Dark vintage coupe kicking up amber dust on a winding desert canyon road',
    featured: true,
    accentTone: 'copper',
  },
  {
    id: 'amber-flacon-caustics',
    title: 'Fluted Amber Flacon in Suspended Mist',
    category: 'Macro',
    model: 'Nano Banana',
    ratio: '1:1',
    lens: '90mm Macro f/4',
    lighting: 'Hard golden backlight',
    summary: 'Refractive glass study designed for luxury fragrance drops with razor-sharp caustic reflections on wet stone.',
    promptText:
      'Commercial macro studio photograph of an unbranded fluted amber glass perfume bottle resting on wet honed charcoal slate. Microscopic water droplets suspended sharply in mid-air to the right of the glass cap. Strong warm golden backlight carving long caustic light bands across the wet stone texture. Shallow depth of field melting the background into warm amber bokeh, crisp glass specular highlights, true-to-life liquid viscosity, editorial luxury campaign finish.',
    negativePrompt:
      'printed brand labels, crooked bottle cap, cloudy plastic texture, smeared water blobs, flat front flash, white studio void, harsh chromatic aberration, low-res noise.',
    settings: {
      cfg: '5.5 Guidance',
      steps: '32 Steps',
      motionOrShutter: '1/2500s flash sync',
      durationOrSeed: '1:1 native · 2048px',
      filmStock: 'Medium Format Digital',
    },
    publishedAt: '2026-12-15',
    popularity: 918,
    image: '/src/assets/images/amber_perfume_macro_1798179049780.jpg',
    imageAlt: 'Fluted amber glass perfume bottle with suspended water droplets on wet dark slate',
    featured: true,
    accentTone: 'amber',
  },
  {
    id: 'director-tungsten-portrait',
    title: 'Tungsten Key Director Portrait',
    category: 'Photography',
    model: 'Picsart AI',
    ratio: '4:5',
    lens: '85mm f/1.4',
    lighting: 'Sculpted Rembrandt tungsten',
    summary: 'Editorial monochrome-leaning portrait with authentic skin pores, beard texture, and cinema camera rigging.',
    promptText:
      'Candid editorial portrait of a North African male film director in a fine-knit charcoal turtleneck standing beside a matte black cinema camera on a heavy tripod inside a dimly lit studio. Single warm tungsten softbox creating sculpted Rembrandt side lighting across his cheekbone and brow, cool dark slate concrete wall falling into soft shadow behind him. Authentic skin texture with fine pores, slight film halation on metallic edges, Leica 85mm f/1.4 natural bokeh, muted documentary color grade.',
    negativePrompt:
      'airbrushed wax skin, glossy beauty filter, extra fingers, distorted camera lenses, floating cables, symmetrical AI stare, oversaturated orange skin, watermark.',
    settings: {
      cfg: '5.0 Guidance',
      steps: '28 Steps',
      motionOrShutter: '1/125s · f/1.4',
      durationOrSeed: '4:5 portrait · High detail',
      filmStock: 'Leica Monochrom Color',
    },
    publishedAt: '2026-12-12',
    popularity: 774,
    image: '/src/assets/images/director_portrait_moody_1798179048667.jpg',
    imageAlt: 'North African filmmaker in a dark turtleneck beside a cinema camera under warm amber key light',
    featured: true,
    accentTone: 'slate',
  },
  {
    id: 'espresso-crema-pour',
    title: 'High-Speed Espresso Pour & Steam',
    category: 'Commercial',
    model: 'Nano Banana',
    ratio: '1:1',
    lens: '100mm Macro',
    lighting: 'Warm rim & dark negative fill',
    summary: 'Tactile beverage commercial hero frame freezing glossy crema viscosity and backlit vapor curls.',
    promptText:
      'Ultra-sharp commercial beverage photograph of rich dark espresso streaming smoothly from a naked portafilter into a ribbed smoked-glass tumbler resting on a matte black slate bar. Warm golden rim light illuminating wispy curls of aromatic steam rising into dark negative space. Crisp micro-bubbles in velvety tiger-stripe crema, realistic hand gripping the walnut handle on the upper left edge, 1/2000s shutter clarity, dark luxury cafe mood.',
    negativePrompt:
      'thick paint-like liquid, fake smoke plumes, bent glass ribs, floating spoon, cafe logos, overly bright white counter, melted fingers, unnatural foam color.',
    settings: {
      cfg: '6.0 Guidance',
      steps: '34 Steps',
      motionOrShutter: '1/2000s · f/5.6',
      durationOrSeed: '1:1 commercial · 2048px',
      filmStock: 'Commercial Clean Contrast',
    },
    publishedAt: '2026-12-10',
    popularity: 839,
    image: '/src/assets/images/espresso_pour_commercial_1798179050312.jpg',
    imageAlt: 'Glossy espresso pouring into a ribbed smoked glass cup with golden backlit steam',
    featured: true,
    accentTone: 'copper',
  },
  {
    id: 'atlantic-cliff-hook',
    title: 'Basalt Cliff Swell Drone Reveal',
    category: 'Reels Hooks',
    model: 'Seedance',
    ratio: '9:16',
    lens: '24mm Aerial Wide',
    lighting: 'Amber dusk horizon break',
    summary: 'Three-second scroll-stopping vertical drone dive from misty horizon directly toward crashing dark surf.',
    promptText:
      'Vertical 9:16 cinematic aerial shot descending rapidly along dark volcanic basalt sea cliffs as heavy Atlantic waves explode into intricate white foam lace below. Low storm clouds part on the horizon just long enough to throw a thin amber sunbeam across wet cliff ridges and rising sea spray. Deep slate-blue ocean depth, natural wind drift, crisp water droplet physics, strong forward momentum in the first two seconds ideal for a Reels cold open.',
    negativePrompt:
      'flat calm sea, fake turquoise tropical water, static slide show pan, repeating cliff tiles, overly bright sunset orange, glitching foam edges, blurry horizon.',
    settings: {
      cfg: '6.8 Guidance',
      steps: '38 Steps',
      motionOrShutter: 'Motion 7/10 · 30fps',
      durationOrSeed: '4s hook clip · Seed 88104',
      filmStock: 'Fuji Eterna Soft Slate',
    },
    publishedAt: '2026-12-08',
    popularity: 965,
    image: '/src/assets/images/coastal_cliff_reel_1798179049546.jpg',
    imageAlt: 'Vertical aerial view of dark ocean waves crashing into rugged basalt cliffs at amber dusk',
    featured: true,
    accentTone: 'indigo',
  },
  {
    id: 'rooftop-silence-hook',
    title: 'Match-Cut Tea Pour Morning Hook',
    category: 'Reels Hooks',
    model: 'Seedance',
    ratio: '9:16',
    lens: '40mm Prime',
    lighting: 'Crisp blue-hour dawn',
    summary: 'High-retention vertical opener pairing a steaming glass pour with a sudden whip-pan across waking rooftops.',
    promptText:
      'Fast-paced vertical 9:16 Reels opener starting on an extreme close-up of hot golden mint tea pouring from a hammered brass teapot into a clear glass on a stone parapet at dawn. At the two-second mark, the camera performs a clean whip-pan upward to reveal hazy blue-slate rooftops warming slowly under first amber sunlight. Natural steam dispersion, tactile brass patina, authentic handheld energy, realistic morning exposure shift.',
    negativePrompt:
      'liquid pouring upside down, warped teapot spout, artificial lens flare, flickering buildings during whip-pan, stiff static framing, captions baked into video.',
    settings: {
      cfg: '6.2 Guidance',
      steps: '32 Steps',
      motionOrShutter: 'Motion 7/10 · Whip apex 2s',
      durationOrSeed: '5s vertical · Seed 19305',
      filmStock: 'Kodak Gold 200 Dawn',
    },
    publishedAt: '2026-12-05',
    popularity: 792,
    image: '/src/assets/images/tea_pour_dawn_hook_1798180365645.jpg',
    imageAlt: 'Hammered brass teapot pouring golden mint tea on a rooftop overlooking blue dawn medina roofs',
    accentTone: 'amber',
  },
  {
    id: 'watchmaker-escapement',
    title: 'Mechanical Watch Escapement Macro',
    category: 'Macro',
    model: 'Picsart AI',
    ratio: '1:1',
    lens: '120mm Laowa Probe',
    lighting: 'Pin-spot specular grazing',
    summary: 'Precision horology study highlighting brushed steel bevels, brass balance wheels, and sapphire depth.',
    promptText:
      'Extreme macro studio photograph peering inside an open mechanical wristwatch movement. Brushed titanium bridges, gleaming brass balance wheel, and deep ruby jewel bearings in razor focus across a shallow millimeter plane. Grazing warm tungsten pin-light catches chamfered metallic bevels against deep graphite shadows. No dust clichés, subtle authentic oil sheen on gear teeth, crisp commercial watchmaking catalog grade.',
    negativePrompt:
      'melted gear teeth, impossible overlapping springs, fake gold glitter, text engraving errors, blurry center focus, noisy low-light shadows.',
    settings: {
      cfg: '5.8 Guidance',
      steps: '36 Steps',
      motionOrShutter: 'Focus stack · f/8 equiv.',
      durationOrSeed: '1:1 probe macro',
      filmStock: 'Neutral Technical Grade',
    },
    publishedAt: '2026-12-02',
    popularity: 712,
    image: '/src/assets/images/watch_escapement_macro_1798180368352.jpg',
    imageAlt: 'Extreme macro inside an open mechanical watch movement with brass gears and ruby bearings',
    accentTone: 'slate',
  },
  {
    id: 'elevator-glance-drama',
    title: 'Brushed-Steel Elevator Tension',
    category: 'Drama Series',
    model: 'Seedance',
    ratio: '4:5',
    lens: '35mm Spherical',
    lighting: 'Overhead cool fluorescent & amber lobby bleed',
    summary: 'Subtle psychological-thriller beat built around micro-expressions and warm-vs-cool door separation.',
    promptText:
      'Tight medium shot inside a dim brushed-steel elevator as two characters stand slightly apart in charged silence. Cool neutral overhead panel light softens skin shadows while the closing brass elevator doors slice a vanishing stripe of warm amber lobby light across the floor. Minimal camera push-in, subtle breathing and micro-eye movement, shallow focus on the woman in the foreground, realistic reflections on worn steel walls, prestige television drama aesthetic.',
    negativePrompt:
      'exaggerated acting, open mouth distortion, teleporting reflections, flickering face identity, glowing sci-fi buttons, warped door rails.',
    settings: {
      cfg: '6.5 Guidance',
      steps: '38 Steps',
      motionOrShutter: 'Motion 3/10 · 24fps',
      durationOrSeed: '6s drama beat',
      filmStock: 'Vision3 250D Mixed',
    },
    publishedAt: '2026-11-28',
    popularity: 684,
    image: '/src/assets/images/elevator_tension_drama_1798180368660.jpg',
    imageAlt: 'Two characters standing apart inside a dim brushed-steel elevator with warm amber lobby light',
    accentTone: 'indigo',
  },
  {
    id: 'ceramic-studio-editorial',
    title: 'Artisan Hands Shaping Raw Clay',
    category: 'Photography',
    model: 'Nano Banana',
    ratio: '4:5',
    lens: '50mm f/2',
    lighting: 'North-facing window falloff',
    summary: 'Quiet documentary craft portrait focused on wet stoneware slip, weathered knuckles, and soft window light.',
    promptText:
      'Documentary editorial photograph of a ceramicist hands covered in wet ochre clay slip centering a tall stoneware vessel on a spinning wheel. Soft directional daylight spills from a tall dusty workshop window on the left, carving gentle contrast across knuckle creases and swirling clay grooves. Background shelves fall away in dark muted slate shadow. Zero studio polish, authentic tactile grit, Portra 400 inspired highlight roll-off.',
    negativePrompt:
      'extra thumbs, six fingers, plastic mannequin hands, spotless dry apron, artificial ring light catchlights, oversaturated orange background.',
    settings: {
      cfg: '5.2 Guidance',
      steps: '30 Steps',
      motionOrShutter: '1/250s · f/2.0',
      durationOrSeed: '4:5 documentary',
      filmStock: 'Kodak Portra 400',
    },
    publishedAt: '2026-11-24',
    popularity: 658,
    image: '/src/assets/images/ceramic_hands_editorial_1798180367964.jpg',
    imageAlt: 'Artisan potter hands covered in ochre clay shaping a stoneware vessel beside a dusty window',
    accentTone: 'copper',
  },
  {
    id: 'sneaker-concrete-commercial',
    title: 'Minimal Sneaker Architectural Drop',
    category: 'Commercial',
    model: 'Picsart AI',
    ratio: '1:1',
    lens: '45mm Tilt-Shift',
    lighting: 'Crisp low diagonal sun',
    summary: 'Brutalist retail launch visual balancing raw board-formed concrete shadows with suede texture fidelity.',
    promptText:
      'High-end footwear campaign photograph of a single unbranded low-top slate-gray suede and cream-leather runner balanced on the crisp edge of a raw board-formed concrete plinth. Sharp diagonal late-afternoon sunlight casts an architectural shadow band across the plinth while highlighting fine suede nap and stitched leather perforations. Clean muted background tone, minimalist studio geometry, editorial commercial photography without logos or text.',
    negativePrompt:
      'brand swooshes, gibberish sole text, asymmetrical laces, melting foam midsole, glossy vinyl suede, cluttered street background.',
    settings: {
      cfg: '5.4 Guidance',
      steps: '28 Steps',
      motionOrShutter: 'Tilt-shift · f/8',
      durationOrSeed: '1:1 catalog',
      filmStock: 'Clean Editorial Slate',
    },
    publishedAt: '2026-11-20',
    popularity: 731,
    image: '/src/assets/images/sneaker_concrete_drop_1798180369226.jpg',
    imageAlt: 'Slate-gray suede and cream runner balanced on raw concrete under sharp diagonal sunset light',
    accentTone: 'slate',
  },
  {
    id: 'subway-pass-transition',
    title: 'Subway Window Light Flicker Loop',
    category: 'Video',
    model: 'Seedance',
    ratio: '9:16',
    lens: '35mm Anamorphic',
    lighting: 'Rhythmic amber tunnel strobes',
    summary: 'Seamless looping night-commute study built around steady reflections and passing tunnel bulbs.',
    promptText:
      'Locked-off vertical interior train shot showing a tired commuter resting lightly against the cool glass window at midnight. Rhythmically spaced warm amber tunnel lights pulse across the face and jacket sleeve in steady two-second intervals, leaving soft ghostly reflections in the rain-spotted glass. Deep slate cabin shadows, authentic slight railcar vibration, natural lens breathing, cinematic indie film mood designed to loop cleanly.',
    negativePrompt:
      'face morphing during light pulses, flashing strobe epilepsy effect, warped train window frame, bright daylight exterior, distracting crowded background.',
    settings: {
      cfg: '6.4 Guidance',
      steps: '35 Steps',
      motionOrShutter: 'Motion 3/10 · Loopable',
      durationOrSeed: '6s seamless cycle',
      filmStock: 'Cinestill 800T inspired',
    },
    publishedAt: '2026-11-16',
    popularity: 815,
    image: '/src/assets/images/subway_flicker_loop_1798180367587.jpg',
    imageAlt: 'Commuter resting against a rain-spotted subway window illuminated by warm amber tunnel lights',
    accentTone: 'amber',
  },
];
