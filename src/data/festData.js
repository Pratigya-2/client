/**
 * Centralized static content and configuration data for PRATIGYA 2.0.
 * Keeping all event copy, themes, schedule info, gallery metadata, and form options
 * here makes updates easy for developers and organizing committee maintainers.
 */

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Competitions', to: '/competitions' },
  { label: 'Programme', to: '/programme' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Sponsors', to: '/sponsors' },
  { label: 'About', to: '/about' },
];

export const HERO_CHIPS = [
  { metric: '5,000+', label: 'People reached' },
  { metric: '500K+', label: 'Social media reach' },
  { metric: '30+', label: 'Schools & colleges' },
];

export const COMPETITIONS = [
  {
    id: 'exhibition',
    title: 'Project Exhibition & Model Making Competition',
    description:
      'Present a project, prototype or physical model that addresses a real need. Demonstrate its design, function and practical application to the judging panel and visitors.',
    bullets: [
      'Projects and physical models compete under the same competition',
      'Team size and display requirements: To be announced',
    ],
    ctaLabel: 'Register for exhibition',
    artworkType: 'exhibition',
  },
  {
    id: 'hackathon',
    title: 'Idea-verse 2026',
    description:
      'An ideathon for teams to identify real-world challenges, develop original and practical solutions, and present their ideas to a judging panel.',
    bullets: [
      'Challenge-based ideation and final pitch',
      'Team size and rules: To be announced',
    ],
    ctaLabel: 'Register for Idea-verse 2026',
    artworkType: 'hackathon',
  },
  {
    id: 'robotics',
    title: 'Robotics',
    description:
      'Design, build and program autonomous or remotely piloted robotic systems capable of navigating challenges, precision tasks and arena trials.',
    bullets: [
      'Hardware engineering, embedded control & sensor integration',
      'Arena specs, weight limits and team rules: To be announced',
    ],
    ctaLabel: 'Register for Robotics',
    artworkType: 'robotics',
  },
];

export const EXHIBITION_THEMES = [
  {
    id: 'theme1',
    title: 'THEME 1: Sustainable and Climate-Resilient Infrastructure',
    subtitle: 'Engineering a Sustainable, Resilient and Climate-Adaptive Future',
    description:
      'Innovative, environmentally responsible and disaster-resilient infrastructure solutions.',
    topics: [
      'Earthquake resistance and disaster resilience',
      'Sustainable roads, bridges and transportation',
      'Flood control, river training and water management',
      'Climate-resilient urban infrastructure',
      'Green buildings and eco-friendly materials',
      'Renewable energy and sustainable hydropower',
      'Landslide mitigation and slope stabilization',
      'Rainwater harvesting and sustainable drainage',
      'BIM planning, design and lifecycle management',
    ],
  },
  {
    id: 'theme2',
    title: 'THEME 2: Smart Cities and Intelligent Built Environment',
    subtitle: 'Integrating Engineering, Digital Technologies and Intelligent Infrastructure',
    description:
      'Intelligent, efficient and sustainable urban environments enabled by emerging technologies.',
    topics: [
      'Smart city planning and digital urban development',
      'BIM, smart infrastructure and digital twins',
      'IoT-based buildings and infrastructure',
      'Intelligent transportation and traffic management',
      'Automated parking and smart mobility',
      'Smart water, drainage and waste management',
      'Robotics and construction automation',
      'Sensor-based structural health monitoring',
      'GIS and BIM integration',
      '3D, 4D and 5D BIM applications',
    ],
  },
  {
    id: 'theme3',
    title: 'THEME 3: Innovative Architecture and Future Habitat',
    subtitle: 'Reimagining Sustainable, Affordable and Resilient Living Spaces',
    description:
      'Creative architecture, advanced building technologies and future-ready living environments.',
    topics: [
      'Futuristic and innovative architecture',
      'Sustainable and energy-efficient buildings',
      'Affordable and low-cost housing',
      'Green architecture and passive design',
      'Disaster-resilient housing and settlements',
      'Modular and prefabricated construction',
      'Vertical cities and space-efficient housing',
      'Parametric and computational design',
      'BIM visualization and performance analysis',
      'Integrated architectural and structural BIM workflows',
      'Sustainable settlements and adaptive reuse',
    ],
  },
];

export const IDEATHON_THEMES = [
  {
    id: 'theme1',
    title: 'Theme 01: Digital Innovation and Emerging Technologies',
    subtitle: 'Leveraging AI, IoT and Digital Solutions for Real-World Challenges.',
    topics: [
      'Artificial Intelligence and Machine Learning',
      'Software, Mobile Applications and Digital Platforms',
      'Robotics, Automation and IoT',
      'Cybersecurity and Data-driven Solutions',
    ],
  },
  {
    id: 'theme2',
    title: 'Theme 02: Entrepreneurship and Business Innovation',
    subtitle: 'Technology-Driven Ideas for Economic Growth and New Opportunities.',
    topics: [
      'Technology-based Startups and Business Models',
      'E-commerce and Digital Marketplaces',
      'FinTech and Digital Payment Solutions',
      'Local Business Transformation',
      'Employment and Skill Development Platforms',
    ],
  },
  {
    id: 'theme3',
    title: 'Theme 03: Social Innovation and Community Development',
    subtitle: 'Using Technology to Address Social Challenges and Improve Lives.',
    topics: [
      'Digital Solutions for Education and Healthcare',
      'Rural Development and Public Service Delivery',
      'Social Inclusion and Accessibility',
      'Community Empowerment',
      'Technology for Disaster Management',
    ],
  },
  {
    id: 'theme4',
    title: 'Theme 04: Sustainable Development and Environmental Solutions',
    subtitle: 'Innovating Technology-Based Solutions for a Sustainable Future.',
    topics: [
      'Renewable Energy and Energy Efficiency',
      'Smart Agriculture and Food Security',
      'Waste Management and Recycling',
      'Climate Change and Environmental Protection',
      'Sustainable Infrastructure and Urban Solutions',
    ],
  },
];

export const ROBOTICS_THEMES = [
  {
    id: 'theme1',
    title: 'THEME 1: Autonomous Navigation & Line-Following Systems',
    subtitle: 'High-Speed Path Tracking, PID Control and Intelligent Sensing',
    description:
      'Precision autonomous bots engineered for rapid path tracking, obstacle avoidance and real-time decision making.',
    topics: [
      'High-speed PID line following and junction solving',
      'Ultrasonic, LiDAR and IR sensor fusion navigation',
      'Maze solving and autonomous path optimization',
      'Microcontroller and embedded real-time control',
      'Low-latency motor driver and power architecture',
    ],
  },
  {
    id: 'theme2',
    title: 'THEME 2: Robo-Combat, Sumo & Mechanical Arena',
    subtitle: 'Torque, Structural Rigidity and Strategic Arena Control',
    description:
      'Rugged wired or wireless mechanical bots built for traction, pushing power and tactical arena performance.',
    topics: [
      'Autonomous and RC Robo-Sumo chassis engineering',
      'Robo-Soccer and precision ball-handling mechanisms',
      'High-torque drivetrain and differential steering',
      'Impact-resistant frame fabrication and battery safety',
      'RF / Bluetooth telemetry and low-lag manual control',
    ],
  },
  {
    id: 'theme3',
    title: 'THEME 3: Disaster-Response Rovers, Drones & Mechatronics',
    subtitle: 'Field Robotics for Terrain Mobility, Rescue and Automation',
    description:
      'Practical robotic platforms designed for rugged terrain, search-and-rescue support, agriculture and industrial tasks.',
    topics: [
      'All-terrain rocker-bogie and tracked rescue rovers',
      'Robotic arms, pick-and-place manipulators and grippers',
      'Autonomous UAV / drone stabilization and payload delivery',
      'Remote camera telemetry and environmental hazard sensing',
      'Smart agricultural and automated inspection robotics',
    ],
  },
];

export const ABOUT_PILLARS = [
  { symbol: '◆', title: 'Purpose', description: 'A national platform to showcase technical skills.' },
  { symbol: '✦', title: 'Innovation', description: 'Fresh ideas that solve real problems.' },
  { symbol: '⚙', title: 'Engineering creativity', description: 'Building, designing and making.' },
  { symbol: '⬡', title: 'National participation', description: 'Colleges and schools from across Nepal.' },
];

export const BENEFITS = [
  {
    number: '01',
    title: 'Build practical skills',
    description: 'Apply classroom learning to a project, prototype, model or original idea.',
  },
  {
    number: '02',
    title: 'Practice presenting',
    description: 'Explain your approach, demonstrate your work and respond to questions.',
  },
  {
    number: '03',
    title: 'Get feedback',
    description: 'Hear perspectives from judges, visitors and fellow participants.',
  },
  {
    number: '04',
    title: 'Meet collaborators',
    description: 'Connect with students and the wider engineering community from across Nepal.',
  },
];

export const PROGRAM_PHASES = [
  {
    number: '01',
    title: 'Phase 1 · Panel Discussion',
    paragraphs: [
      'Campus dialogue designed to exchange ideas, perspectives and experiences across engineering, technology and student innovation.',
    ],
  },
  {
    number: '02',
    title: 'Phase 2 · Main Events',
    paragraphs: [
      'IDEAVERSE 2026: presents hardware prototypes, software applications, IoT devices and research posters under “Innovation Beyond Boundaries.”',
      'NIRMAAN 2026: showcases structural engineering, IoT modelling, sustainable infrastructure testing and architectural design.',
      'Engineering Darpan Showcase: features engineering literature, technical articles and student achievements before official publication.',
    ],
  },
  {
    number: '03',
    title: 'Phase 3 · Grand Closing Ceremony',
    paragraphs: [
      'The official launch of Engineering Darpan, awards and certificate distribution, sponsor felicitation, cultural performances and formal closing remarks.',
    ],
  },
];

export const REACH_STATS = [
  { value: '5,000+', label: 'People reached' },
  { value: '500K+', label: 'Social reach' },
  { value: '15+', label: 'Events & activities' },
  { value: '30+', label: 'Schools & colleges' },
  { value: '400+', label: 'Participants' },
];

export const GUIDELINE_GROUPS = [
  {
    title: 'Who can participate',
    items: [
      'Students from schools and colleges across Nepal are invited.',
      'Choose the competition that matches your entry.',
      'Age, grade and team-size requirements: To be announced',
    ],
  },
  {
    title: 'Preparing your entry',
    items: [
      'Be ready to explain the problem, your approach and the outcome.',
      'All competition themes are listed on the Competitions page.',
      'Submission format and judging rubric: To be announced',
    ],
  },
  {
    title: 'Event arrangements',
    items: [
      'Target showcase launch: Magh 16, 2083 B.S. at 10:00 AM (official schedule details to be confirmed)',
      'Venue and schedule: see the Programme page; schedule PDF coming soon.',
      'Registration fee: NPR 2,000 (payable via Cash / on-site or the Bank QR shown in the registration form).',
    ],
  },
];

export const GALLERY_PHOTOS = [
  {
    src: '/pratigya-season1/gallery/engineering-darpan.jpeg',
    title: 'Official Ceremony',
    category: 'EVENT HIGHLIGHTS',
    alt: 'Official Engineering Darpan book handover ceremony at PRATIGYA Season 1',
    description:
      'Faculty members, guests, and student coordinators during the official Engineering Darpan magazine handover ceremony at PRATIGYA Season 1, School of Engineering, Far Western University.',
  },
  {
    src: '/pratigya-season1/gallery/project-demonstration.jpeg',
    title: 'Project Demonstration',
    category: 'PROJECT EXHIBITION',
    alt: 'Students presenting an exhibition project',
    description:
      'Student teams demonstrating working engineering prototypes, live test setups, and practical project functionality to judges and exhibition visitors.',
  },
  {
    src: '/pratigya-season1/gallery/engineering-innovation.jpeg',
    title: 'Engineering Innovation',
    category: 'STUDENT PROJECTS',
    alt: 'Student demonstrating an engineering model',
    description:
      'Participants explaining original design ideas, engineering problem-solving approaches, and hands-on technical builds built during Season 1.',
  },
  {
    src: '/pratigya-season1/gallery/madan-chowk.jpeg',
    title: 'Madan Chowk Model',
    category: 'CIVIL ENGINEERING',
    alt: 'Madan Chowk infrastructure model',
    description:
      'Detailed physical civil engineering scale model depicting the Madan Chowk intersection, road planning, and local urban infrastructure layout.',
  },
  {
    src: '/pratigya-season1/gallery/infrastructure-design.jpeg',
    title: 'Infrastructure Design',
    category: 'ENGINEERING MODELS',
    alt: 'Students presenting an infrastructure model',
    description:
      'Civil and structural engineering students presenting physical site models, modern building layouts, and regional development concepts.',
  },
  {
    src: '/pratigya-season1/gallery/bridge-engineering.jpeg',
    title: 'Bridge Engineering',
    category: 'CIVIL ENGINEERING',
    alt: 'Bridge and landscape engineering model',
    description:
      'Scale bridge and terrain infrastructure model illustrating structural span geometry, truss stability, and river-crossing connectivity.',
  },
  {
    src: '/pratigya-season1/gallery/smart-city.jpeg',
    title: 'Smart City Projects',
    category: 'INNOVATION SHOWCASE',
    alt: 'Smart city and renewable energy model',
    description:
      'Integrated smart city and renewable energy showcase demonstrating sustainable urban planning, solar power integration, and connected utilities.',
  },
];
// export const GALLERY_PHOTOS = [
//   {
//     src: '/pratigya-season1/image-1.svg',
//     title: 'Official Ceremony',
//     category: 'EVENT HIGHLIGHTS',
//     alt: 'Official Engineering Darpan book handover ceremony at PRATIGYA Season 1',
//   },
//   {
//     src: '/pratigya-season1/image-2.svg',
//     title: 'Project Demonstration',
//     category: 'PROJECT EXHIBITION',
//     alt: 'Students presenting an exhibition project',
//   },
//   {
//     src: '/pratigya-season1/image-3.svg',
//     title: 'Engineering Innovation',
//     category: 'STUDENT PROJECTS',
//     alt: 'Student demonstrating an engineering model',
//   },
//   {
//     src: '/pratigya-season1/image-4.svg',
//     title: 'Madan Chowk Model',
//     category: 'CIVIL ENGINEERING',
//     alt: 'Madan Chowk infrastructure model',
//   },
//   {
//     src: '/pratigya-season1/image-5.svg',
//     title: 'Infrastructure Design',
//     category: 'ENGINEERING MODELS',
//     alt: 'Students presenting an infrastructure model',
//   },
//   {
//     src: '/pratigya-season1/image-6.svg',
//     title: 'Bridge Engineering',
//     category: 'CIVIL ENGINEERING',
//     alt: 'Bridge and landscape engineering model',
//   },
//   {
//     src: '/pratigya-season1/image-7.svg',
//     title: 'Smart City Projects',
//     category: 'INNOVATION SHOWCASE',
//     alt: 'Smart city and renewable energy model',
//   },
// ];

export const SPONSOR_TIERS = [
  {
    title: 'Title Sponsor',
    description:
      'Highest visibility, an 8 ft × 8 ft main-centre stall, dedicated stage time and event branding integration.',
  },
  {
    title: 'Powered By',
    description:
      'Comprehensive digital and print integration, a 5 ft × 5 ft high-traffic stall and stage recognition.',
  },
  {
    title: 'In Association With',
    description:
      'Print and social-media brand integration, promotional video support and closing ceremony recognition.',
  },
  {
    title: 'Partner Sponsor',
    description:
      'Venue presence, dedicated social media promotion and a certificate of appreciation.',
  },
  {
    title: 'Supported By',
    description: 'Brand visibility across event materials and formal sponsor recognition.',
  },
  {
    title: 'General Sponsor',
    description: 'Social media and event-graphic branding with formal appreciation.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Who can participate?',
    answer: 'प्रतिज्ञा 2.0 is open to all colleges and schools across Nepal.',
  },
  {
    question: 'How do I register?',
    answer:
      'Open the Registration page, select your competition track (Project Exhibition & Model Making, Idea-verse 2026, or Robotics), and submit the online form. Your registration code is generated immediately for committee review.',
  },
  {
    question: 'What is the registration fee and how can I pay?',
    answer:
      'The registration fee is NPR 2,000. Two payment options are available: Cash / on-site at the organizing desk or Bank QR directly inside the registration form. Verify the official committee account name before confirming your Bank QR payment.',
  },
  {
    question: 'When and where is the event?',
    answer:
      'The countdown targets Magh 16, 2083 B.S. at 10:00 AM, with confirmed venue details and exact timings published in an official update. The program schedule PDF will be added to the Programme page.',
  },
  {
    question: 'What is Idea-verse 2026?',
    answer:
      'Idea-verse 2026 is the ideathon at PRATIGYA 2.0. Participants develop and pitch solutions under one of the four published themes; schedule and detailed rules will be shared by the committee.',
  },
  {
    question: 'What is included in the Robotics competition?',
    answer:
      'The Robotics track covers Autonomous Navigation & Line-Following Systems, Robo-Combat / Sumo & Mechanical Arena, and Disaster-Response Rovers, Drones & Mechatronics. Arena dimensions and hardware specs will be announced by the committee.',
  },
  {
    question: 'Who do I contact with questions?',
    answer:
      'Contact the School of Engineering, Far Western University, using the email or phone details below.',
  },
];

export const CONTACT_CARDS = [
  {
    title: 'Organized by',
    lines: ['School of Engineering', 'Far Western University, Nepal'],
  },
  {
    title: 'Email enquiries',
    links: [
      // { label: 'societyofengineeringstudent@gmail.com', href: 'mailto:societyofengineeringstudent@gmail.com' },
      { label: 'pratigya@fwu.edu.np', href: 'mailto:pratigya@fwu.edu.np' },
    ],
    action: { label: 'Send an email', href: 'mailto:pratigya@fwu.edu.np' },
  },
  {
    title: 'Phone enquiries',
    links: [{ label: '+977 986-881-3091', href: 'tel:+9779868813091' }],
    action: { label: 'Call the committee', href: 'tel:+9779868813091' },
  },
  {
    title: 'Pratigya Coordinator',
    lines: ['Pradeep Nath'],
    links: [{ label: '+977 986-881-3091', href: 'tel:+9779868813091' }],
  },
  {
    title: 'SOES President',
    lines: ['Lokesh Joshi'],
    links: [{ label: '+977 986-853-4261', href: 'tel:+9779868534261' }],
  },
  {
    title: 'Official Facebook',
    lines: ['Society of Engineering Students'],
    links: [
      {
        label: 'View the SOES page',
        href: 'https://www.facebook.com/profile.php?id=100083543161885',
        external: true,
      },
    ],
  },
];

export const COMPETITION_LABELS = {
  exhibition: 'Project Exhibition & Model Making Competition',
  hackathon: 'Idea-verse 2026',
  robotics: 'Robotics',
};

export const REGISTRATION_OPTIONS = {
  educationLevels: [
    { value: 'school', label: 'School' },
    { value: 'undergraduate', label: 'Undergraduate' },
    { value: 'graduate', label: 'Graduate' },
    { value: 'other', label: 'Other' },
  ],
  exhibitionThemes: [
    { value: 'theme1', label: 'Theme 1: Sustainable and Climate-Resilient Infrastructure' },
    { value: 'theme2', label: 'Theme 2: Smart Cities and Intelligent Built Environment' },
    { value: 'theme3', label: 'Theme 3: Innovative Architecture and Future Habitat' },
  ],
  projectAreas: [
    { value: 'software', label: 'Software' },
    { value: 'hardware', label: 'Hardware' },
    { value: 'iot', label: 'Internet of Things' },
    { value: 'research', label: 'Research' },
    { value: 'other', label: 'Other' },
  ],
  ideathonThemes: [
    { value: 'theme1', label: 'Theme 01: Digital Innovation and Emerging Technologies' },
    { value: 'theme2', label: 'Theme 02: Entrepreneurship and Business Innovation' },
    { value: 'theme3', label: 'Theme 03: Social Innovation and Community Development' },
    { value: 'theme4', label: 'Theme 04: Sustainable Development and Environmental Solutions' },
  ],
  roboticsThemes: [
    { value: 'theme1', label: 'Theme 1: Autonomous Navigation & Line-Following Systems' },
    { value: 'theme2', label: 'Theme 2: Robo-Combat, Sumo & Mechanical Arena' },
    { value: 'theme3', label: 'Theme 3: Disaster-Response Rovers, Drones & Mechatronics' },
  ],
  roboticsCategories: [
    { value: 'autonomous', label: 'Autonomous / Line Follower' },
    { value: 'combat_sumo', label: 'Robo-Sumo / Soccer / Arena' },
    { value: 'rover_drone', label: 'Rover / Drone / UAV' },
    { value: 'mechatronics', label: 'Robotic Arm / Mechatronics' },
    { value: 'other', label: 'Other' },
  ],
  paymentMethods: [
    { value: 'cash', label: 'Cash / on-site' },
    { value: 'bank_qr', label: 'Bank QR' },
  ],
};
