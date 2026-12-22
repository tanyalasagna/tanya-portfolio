export type Project = {
  slug: string;
  title: string;
  displayTitle?: string;
  subtitle?: string;
  mobileTitle?: string;
  tags: string[];
  description: string;
  thumbnail: string;
  thumbnailAspect?: string;
  poster?: string; // a still of a video thumbnail: shown while the video loads, if it can't load, and when the page is printed
  videoPlayOnce?: boolean;
  videoEndOnFirstFrame?: boolean;
  role: string[];
  tools: string[];
  duration: string;
  team: string;
  impact: string[];
  teamLabel?: string;
  toolsLabel?: string;
};

export const projects: Project[] = [
  {
    slug: 'sift',
    title: 'Designing a browser extension for more intentional shopping',
    displayTitle: 'Sift',
    subtitle: 'Designing a browser extension for more intentional shopping',
    tags: ['Graduate capstone, 2026'],
    description: 'Web extension \\ AI prototyping',
    thumbnail: '/images/Sift TN (1).mp4',
    poster: '/images/posters/sift.webp',
    thumbnailAspect: '3/2',
    videoPlayOnce: true,
    role: ['Product designer'],
    tools: ['Figma', 'Claude + Figma MCP'],
    duration: 'Spring 2026\n2 months',
    team: 'Just me!',
    impact: [],
  },
  {
    slug: 'frogslayer',
    title: 'Building and testing arcade kiosk prototypes to develop UX guidelines',
    displayTitle: 'Frogslayer',
    subtitle: 'Building and testing arcade kiosk prototypes to develop UX guidelines',
    mobileTitle: 'Building and testing arcade kiosk prototypes to develop UX guidelines',
    tags: ['Apprenticeship, 2025'],
    description: 'Design research \\ Usability testing',
    thumbnail: '/images/fs new pixel.png',
    thumbnailAspect: '4/3',
    role: ['UX designer', 'Lead - Usability testing'],
    tools: ['UX design & research', 'Usability testing'],
    duration: 'Fall 2025\n4 months',
    team: '(5 designers)\nChanseo, Kathleen, Nina, Raelee & Ryan',
    impact: [],
    teamLabel: 'Collaborators',
    toolsLabel: 'Skills',
  },
  {
    slug: 'loopyloop',
    title: 'Designing tools for material identification and pattern writing',
    displayTitle: 'Loopyloop',
    subtitle: 'Designing tools for material identification and pattern writing',
    tags: ['Personal project, 2024'],
    description: 'Web platform \\ Participatory design',
    thumbnail: '/images/ll rounded.mp4',
    poster: '/images/posters/project-three.webp',
    thumbnailAspect: '3/2',
    videoPlayOnce: true,
    videoEndOnFirstFrame: true,
    role: ['UX designer', 'Researcher'],
    tools: ['Web design', 'Contextual research', 'Participatory design'],
    duration: 'Fall 2024\n1 month',
    team: '(3 Designers)\nAffan, Kareena and Mustafa',
    impact: [],
    teamLabel: 'Collaborators',
    toolsLabel: 'Skills',
  },
  {
    slug: 'return-on-imagination',
    title: 'Writing and designing an eBook on the future of hospitality',
    displayTitle: 'Return on Imagination',
    subtitle: 'Writing and designing an eBook on the future of hospitality',
    tags: ['Client work, 2023'],
    description: 'Brand positioning \\ Content writing',
    thumbnail: '/images/roi green.png',
    thumbnailAspect: '4/3',
    role: ['Content writing', 'Concept ideation'],
    tools: ['Content writing', 'Storytelling'],
    duration: 'Early 2023\n3 weeks',
    team: 'Julian Fernando (Graphic designer)\nFemina Somnath (Editor)',
    impact: [],
    teamLabel: 'Collaborators',
    toolsLabel: 'Skills',
  },
];
