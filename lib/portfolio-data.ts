export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  accent: string;
};

export type ProjectLogImage = {
  path: string;
  alt: string;
  label?: string;
  background?: 'mint';
};

export type ProjectLogSection = {
  number: string;
  title: string;
  description: string;
  image: ProjectLogImage;
  imagePair?: [ProjectLogImage, ProjectLogImage];
  supportingImage?: ProjectLogImage;
};

export type ProjectLog = {
  number: string;
  title: string;
  subtitle: string;
  tags: string[];
  overview: string;
  scene: ProjectLogImage;
  sections: ProjectLogSection[];
};

export const navigation = [
  { label: 'Home', href: '#home', icon: '⌂' },
  { label: 'About', href: '#about', icon: '◉' },
  { label: 'Projects', href: '#projects', icon: '▣' },
  { label: 'Skills', href: '#skills', icon: '✦' },
  { label: 'Journey', href: '#journey', icon: '↝' },
  { label: 'Contact', href: '#contact', icon: '✉' },
];

export const captainStats = [
  { label: 'Curiosity', value: 92, icon: '♥', color: '#f06f8c' },
  { label: 'Creativity', value: 86, icon: '★', color: '#786ed4' },
  { label: 'Courage', value: 80, icon: '⚓', color: '#44b9ae' },
  { label: 'Energy', value: 84, icon: 'ϟ', color: '#f2aa55' },
];

export const projects: Project[] = [
  {
    number: '01',
    title: 'DriftMart',
    category: '3D Modelling · VR Interaction',
    description: 'An immersive VR supermarket where users explore local cultures, everyday products, and stories while browsing freely in a calm, playful environment.',
    image: '/images/tidekeeper.png',
    tags: ['UNITY', 'BLENDER', 'UI/UX'],
    accent: 'coral',
  },
  {
    number: '02',
    title: 'Willow Loop',
    category: 'Community Service · Sustainable Design',
    description: 'A community-based system that captures airborne willow catkins in public and residential spaces, then reuses them as an oil-absorbing material.',
    image: '/images/shoreline-archive.png',
    tags: ['RHINO', 'SERVICE DESIGN', 'MATERIALS'],
    accent: 'lilac',
  },
  {
    number: '03',
    title: 'RIVORY',
    category: 'Service Design, UI/UX Design',
    description: 'A community-based river monitoring system that captures transient pollution through automated sampling, on-site screening, and citizen participation.',
    image: '/images/rivory/river.png',
    tags: ['ARDUINO', 'BLENDER', 'UI/UX'],
    accent: 'mint',
  },
  {
    number: '04',
    title: 'AI Fabric Lab',
    category: 'AI Textile · Generative Interaction',
    description: 'An AI-powered textile platform that transforms text inputs into adjustable fabric patterns through real-time generative interaction and control.',
    image: '/images/deep-dive-lab.png',
    tags: ['STABLE DIFFUSION', 'LoRA', 'CONTROLNET'],
    accent: 'mint',
  },
];

export const projectLogs: Record<string, ProjectLog> = {
  '01': {
    number: '01',
    title: 'DriftMart',
    subtitle: '3D Modelling · VR Interaction · UI/UX Design',
    tags: ['UNITY', 'BLENDER', 'UI/UX', 'VR'],
    overview: 'Three modes support discovery, relaxation, and playful learning through authentic products, adaptive NPCs, and validated local stories.',
    scene: {
      path: '/images/driftmart/scene.png',
      alt: 'DriftMart VR supermarket scene',
      label: 'DriftMart scene',
    },
    sections: [
      {
        number: '03',
        title: 'TASK MODE',
        description: 'Complete guided shopping tasks while discovering authentic products and local stories.',
        image: { path: '/images/driftmart/screen1.png', alt: 'DriftMart Task Mode' },
      },
      {
        number: '04',
        title: 'CALM MODE',
        description: 'Browse at your own pace in a low-pressure environment designed for gentle exploration.',
        image: { path: '/images/driftmart/screen2.png', alt: 'DriftMart Calm Mode' },
      },
      {
        number: '05',
        title: 'KIDS MODE',
        description: 'Learn through playful prompts, friendly characters, and approachable interactions.',
        image: { path: '/images/driftmart/screen3.png', alt: 'DriftMart Kids Mode' },
      },
    ],
  },
  '02': {
    number: '02',
    title: 'Willow Loop',
    subtitle: 'Community Service · Sustainable Design',
    tags: ['RHINO', 'SERVICE DESIGN', 'MATERIALS'],
    overview: 'To enable the collection and reuse of willow catkins, the project introduces a two-stage capture system: a primary collection structure in public spaces and a secondary capture module integrated into residential facades.',
    scene: {
      path: '/images/willowloop/tree.png',
      alt: 'Willow Loop project scene',
      label: 'Willow Loop scene',
    },
    sections: [
      {
        number: '03',
        title: 'Residential Facade Module',
        description: 'Capture catkins close to homes\nwithout disrupting daily life.',
        image: { path: '/images/willowloop/tree1.png', alt: 'Willow Loop research', label: 'Willow Loop research' },
      },
      {
        number: '04',
        title: 'Public Capture Structure',
        description: 'Capture large amounts of drifting catkins\nin open spaces.',
        image: { path: '/images/willowloop/tree2.png', alt: 'Willow Loop design', label: 'Willow Loop design' },
      },
    ],
  },
  '04': {
    number: '04',
    title: 'AI Fabric Lab',
    subtitle: 'AI Textile · Generative Interaction',
    tags: ['STABLE DIFFUSION', 'LoRA', 'CONTROLNET'],
    overview: 'AI Fabric Lab is an interactive generative design platform that explores how AI can support textile ideation. Users can generate and adjust textile patterns through text and image inputs while controlling visual parameters in real time.',
    scene: {
      path: '/images/aifabriclab/screen11.png',
      alt: 'AI Fabric Lab interface with garment controls and a 2D pattern editor',
      label: 'AI Fabric Lab scene',
    },
    sections: [
      {
        number: '03',
        title: 'Pipeline',
        description: 'Converting text-based fabric parameters into generated textile visuals through encoding, denoising, and image decoding.',
        image: { path: '/images/aifabriclab/fig1.png', alt: 'AI Fabric Lab generation pipeline', label: 'AI Fabric Lab generation pipeline' },
      },
      {
        number: '04',
        title: 'Generation results',
        description: 'Generating multiple weave structures while preserving color and structural details.',
        image: { path: '/images/aifabriclab/website1.png', alt: 'AI Fabric Lab 2D dress pattern preview' },
        supportingImage: { path: '/images/aifabriclab/website2.png', alt: 'AI Fabric Lab 3D preview of a yellow dress and its fabric weave' },
      },
    ],
  },
  '03': {
    number: '03',
    title: 'RIVORY',
    subtitle: 'Service Design, UI/UX Design',
    tags: ['ARDUINO', 'BLENDER', 'UI/UX'],
    overview: 'Rivory integrates real-time sensing, automated sampling, and on-site screening to capture transient river pollution and engage communities in water quality monitoring.',
    scene: { path: '/images/rivory/water1.png', alt: 'RIVORY river monitoring system' },
    sections: [
      {
        number: '03',
        title: 'Underwater Monitoring Node',
        description: 'Detects water quality anomalies in real time and automatically preserves samples.',
        imagePair: [
          { path: '/images/rivory/m1.png', alt: 'Underwater monitoring node design' },
          { path: '/images/rivory/model1.png', alt: 'Underwater monitoring node model' },
        ],
        image: { path: '/images/rivory/water2.png', alt: 'Underwater monitoring node in context' },
      },
      {
        number: '04',
        title: 'Preliminary Testing Bench',
        description: 'Enables rapid on-site screening, sample bottle cleaning, and storage.',
        image: { path: '/images/rivory/m2.png', alt: 'Preliminary testing bench design' },
        supportingImage: { path: '/images/rivory/water3.png', alt: 'Preliminary testing bench in context' },
      },
      {
        number: '05',
        title: 'Community App',
        description: 'Connects residents through task coordination, data sharing, and feedback.',
        image: { path: '/images/rivory/ui-design.png', alt: 'RIVORY community app interface designs', background: 'mint' },
      },
    ],
  },
};

export const driftMartProjectLog = projectLogs['01'];

export const skills = [
  { name: 'UNITY', icon: '/icons/unity.png' },
  { name: 'BLENDER', icon: '/icons/blender.png' },
  { name: 'RHINO', icon: '/icons/rhino.png' },
  { name: 'FIGMA', icon: '/icons/figma.png' },
  { name: 'CLO', icon: '/icons/CLO.png' },
  { name: 'PYTHON', icon: '/icons/python.png' },
  { name: 'SPSS', icon: '/icons/SPSS.png' },
  { name: 'CODEX', icon: '/icons/codex.png' },
];

export const journey = [
  { year: '2021', note: 'Set sail on a creative path', icon: '/icons/1.png' },
  { year: '2023', note: 'Built projects & design skills', icon: '/icons/2.png' },
  { year: '2024', note: 'Service & sustainability', icon: '/icons/3.png' },
  { year: '2025', note: 'Create with AI & interaction', icon: '/icons/4.png' },
];
