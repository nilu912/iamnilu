export type ProjectCategory = 'Full Stack & Cloud' | 'AI & RAG' | 'Blockchain & Web3';

export interface InfraNode {
  id: string;
  nodeLabel: string;
  title: string;
  spec: string;
  role: string;
  status: string;
  statusTone: 'emerald' | 'cyan';
  domain: string;
  description: string;
  details: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: ProjectCategory;
  badge: string;
  liveUrl: string;
  liveLabel?: string;
  githubUrl: string;
  tech: string[];
  highlights: string[];
  architectureNote: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
  note: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

export const portfolioData = {
  site: {
    primaryDomain: 'lexusnc.me',
    primaryUrl: 'https://lexusnc.me',
    subdomains: {
      rag: 'https://rag.lexusnc.me',
      web3: 'https://web3.lexusnc.me',
      local: 'https://local.lexusnc.me',
    },
  },

  profile: {
    name: 'Nilu Panchal',
    brandTag: 'lexusnc.me',
    liveBadge: 'Hosted on Oracle Cloud • Routed via NGINX & Tailscale',
    headline: 'Full Stack Developer12',
    tagline:
      'Building scalable React, TypeScript & Node.js applications deployed on Linux cloud servers',
    summary:
      'Full Stack Developer experienced in building and maintaining production web applications using React.js, TypeScript, Node.js, Express.js, and Java. Skilled in developing REST APIs, integrating frontend and backend systems, and deploying containerized apps on Ubuntu Linux servers with Docker and NGINX.',
    location: 'Ahmedabad, Gujarat, India',
    email: 'panchalnilu91@gmail.com',
    phone: '+91-9081575637',
    githubUrl: 'https://github.com/nilu912',
    linkedinUrl: 'https://linkedin.com/in/nilu912',
    resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
    resumeFileName: 'Nilu_Panchal_Resume.pdf',
    formEndpoint: '',
  },

  metrics: [
    { label: 'Production Scale', value: '1.1M+ Users', detail: 'iKhedut • 99.9% Uptime' },
    { label: 'Cloud Hosting', value: 'Oracle Cloud', detail: 'Ubuntu ARM64 + Docker' },
    { label: 'M.Sc. Blockchain', value: '8.89 CGPA', detail: 'MIT-WPU, Pune' },
    { label: 'Problem Solving', value: '100+ DSA', detail: 'LeetCode Solved' },
  ],

  architecture: {
    title: 'How This Site Runs',
    subtitle:
      'A straightforward setup connecting two Oracle Cloud Ubuntu servers and a local Ubuntu workstation over Tailscale, with NGINX handling HTTPS and subdomain routing.',
    nodes: [
      {
        id: 'public-entry',
        nodeLabel: 'Node 1 • Public Entry',
        title: 'Public Entry',
        spec: 'Oracle E2.1.Micro VPS',
        role: 'DNS, HTTPS & NGINX Reverse Proxy',
        status: 'Ingress Active',
        statusTone: 'emerald',
        domain: 'lexusnc.me :443',
        description:
          "Receives public traffic for lexusnc.me via Namecheap DNS, secures connections with free Let's Encrypt HTTPS (Certbot), and uses NGINX as a reverse proxy to forward requests to the right server port.",
        details: [
          'Namecheap DNS points lexusnc.me and subdomains to the public VPS IP',
          "Automated free HTTPS certificates managed with Certbot (Let's Encrypt)",
          'NGINX routes incoming requests cleanly by domain to backend ports',
        ],
      },
      {
        id: 'private-network',
        nodeLabel: 'Private Network',
        title: 'Tailscale',
        spec: 'Encrypted Private Tunnel',
        role: 'Server-to-Server Connection',
        status: 'Connected',
        statusTone: 'cyan',
        domain: 'Private Mesh IP',
        description:
          'Connects the Oracle Cloud servers and local Ubuntu workstation over a private, encrypted tunnel without exposing home IP addresses or router ports.',
        details: [
          'Links cloud VPS instances and local Ubuntu machine on one private network',
          'Avoids router port forwarding and keeps home IP addresses hidden',
          'Lets NGINX proxy securely to services running on other nodes',
        ],
      },
      {
        id: 'app-host',
        nodeLabel: 'Node 2 • 24/7 App Host',
        title: '24/7 App Host',
        spec: 'Oracle A1.Flex VPS • Ubuntu ARM64',
        role: 'Docker Container Host',
        status: '24/7 Online',
        statusTone: 'emerald',
        domain: 'lexusnc.me / web3 / rag',
        description:
          'Runs Docker containers hosting this portfolio (lexusnc.me) and always-on web demos so the site stays online even when the local laptop is turned off.',
        details: [
          'Serves this React + NGINX portfolio inside a multi-stage Docker container',
          'Keeps live full-stack and Web3 web demos available 24/7',
          'Independent of local workstation uptime',
        ],
      },
      {
        id: 'local-dev',
        nodeLabel: 'Node 3 • Local Dev & AI',
        title: 'Local Dev & AI Machine',
        spec: 'Ubuntu Workstation',
        role: 'Local Development & Ollama',
        status: 'On-Demand',
        statusTone: 'cyan',
        domain: 'local.lexusnc.me',
        description:
          'Used for fast local development (local.lexusnc.me) and running local Ollama models on demand, reachable from the cloud server through Tailscale.',
        details: [
          'Runs local Ollama models on demand for AI Q&A experiments',
          'Preview in-progress apps at local.lexusnc.me via the cloud proxy',
          'Accessible from the cloud server only through the private Tailscale tunnel',
        ],
      },
    ] as InfraNode[],
  },

  projects: [
    {
      id: 'ikhedut-bluehalo',
      title: 'iKhedut Government Portal & BlueHalo Enterprise Platform',
      year: '2025–2026',
      category: 'Full Stack & Cloud',
      badge: 'Production Scale • 1.1M+ Users',
      liveUrl: 'https://ikhedut.gujarat.gov.in',
      liveLabel: 'Live Portal',
      githubUrl: 'https://github.com/nilu912',
      tech: ['React.js', 'TypeScript', 'Redux Toolkit', 'Java Spring Boot', 'Bootstrap'],
      highlights: [
        'Scaled and optimized Gujarat’s iKhedut portal serving 1.1M+ farmers with 99.9% uptime and 40% faster page load times through React optimization and state management.',
        "Built the 'Canning Center' and 'Nursery' modules from scratch and developed type-safe ticketing features on BlueHalo.",
      ],
      architectureNote:
        'Built and maintained in production at Emerging Five using modular React/TypeScript components, Redux Toolkit state management, and Java Spring Boot backend APIs.',
    },
    {
      id: 'rag-doc-assistant',
      title: 'RAG-Based Document Q&A Assistant',
      year: '2026',
      category: 'AI & RAG',
      badge: 'AI & Vector Search',
      liveUrl: 'https://rag.lexusnc.me',
      liveLabel: 'Live Demo',
      githubUrl: 'https://github.com/nilu912/rag_docs_assistent',
      tech: [
        'ReactJS',
        'Node.js',
        'Express.js',
        'TypeScript',
        'MongoDB Atlas Vector Search',
        'Ollama (Llama 3.1)',
        'OpenAI API',
      ],
      highlights: [
        'Built a full-stack document Q&A web app supporting text extraction, chunking, vector embeddings, and grounded answers with source citations.',
        'Supports both local Ollama models (Llama 3.1) and the OpenAI API for flexible inference.',
      ],
      architectureNote:
        'Extracts and chunks uploaded documents into embeddings stored in MongoDB Atlas Vector Search, retrieving relevant context for cited answers via Ollama or OpenAI.',
    },
    {
      id: 'apang-seva-kendra',
      title: 'Apang Seva Kendra Web Portal',
      year: '2025',
      category: 'Full Stack & Cloud',
      badge: 'Live Production',
      liveUrl: 'https://apangsevakendrasangli.org',
      liveLabel: 'Live Site',
      githubUrl: 'https://github.com/nilu912',
      tech: ['MongoDB', 'Express.js', 'ReactJS', 'Node.js', 'Razorpay', 'NGINX', 'Linux VPS'],
      highlights: [
        'Built and deployed a full-stack MERN portal on a Linux VPS with NGINX reverse proxying for a non-profit organization.',
        'Integrated REST APIs, donor/beneficiary records, and Razorpay payments.',
      ],
      architectureNote:
        'Full-stack MERN application hosted on an Ubuntu Linux VPS behind an NGINX reverse proxy with accessible responsive views and Razorpay payment integration.',
    },
    {
      id: 'self-hosted-portfolio',
      title: 'Self-Hosted Portfolio & Reverse Proxy Infrastructure',
      year: '2026',
      category: 'Full Stack & Cloud',
      badge: 'Live on Oracle Cloud',
      liveUrl: 'https://lexusnc.me',
      liveLabel: 'Live Site',
      githubUrl: 'https://github.com/nilu912',
      tech: [
        'Oracle Cloud VPS',
        'Ubuntu Linux',
        'Docker',
        'Docker Compose',
        'NGINX',
        'Certbot (HTTPS)',
        'Tailscale',
      ],
      highlights: [
        'Deployed personal portfolio and project demos on Oracle Cloud Ubuntu servers using Docker and NGINX reverse proxying.',
        'Configured custom domain DNS (lexusnc.me), automated free HTTPS certificates with Certbot, and linked a local Linux workstation privately over Tailscale.',
      ],
      architectureNote:
        'Uses an Oracle E2.1.Micro VPS for Certbot HTTPS termination and NGINX routing, paired with an Oracle A1.Flex ARM64 server running Docker containers and a Tailscale tunnel to a local Ubuntu machine.',
    },
    {
      id: 'web3-vault-voting',
      title: 'NFT Media Vault & Blockchain Voting System',
      year: '2025',
      category: 'Blockchain & Web3',
      badge: 'Web3 / Smart Contracts',
      liveUrl: 'https://web3.lexusnc.me',
      liveLabel: 'Live dApp',
      githubUrl: 'https://github.com/nilu912/media_vault',
      tech: [
        'Solidity',
        'Hardhat',
        'Ethers.js',
        'ReactJS',
        'ERC-721',
        'IPFS (Pinata)',
        'Node.js',
        'MongoDB',
      ],
      highlights: [
        'Built an ERC-721 NFT minting platform supporting 13+ file formats via Pinata IPFS with MetaMask wallet authentication.',
        'Developed a Solidity e-voting dApp featuring 2-step authentication and cryptographic result tracking.',
      ],
      architectureNote:
        'Solidity contracts tested with Hardhat and connected to a React frontend via Ethers.js and MetaMask, storing media files on Pinata IPFS and election data on-chain.',
    },
  ] as ProjectItem[],

  experience: [
    {
      id: 'emerging-five',
      role: 'React JS Developer',
      company: 'Emerging Five',
      period: 'Dec 2025 – Aug 2026',
      type: 'Full-Time / Production',
      highlights: [
        'Scaled iKhedut Government Portal for 1.1M+ farmers across Gujarat (99.9% uptime, 40% faster load times via React optimization and state management).',
        "Designed and built the 'Canning Center' and 'Nursery' modules from scratch into production architecture.",
        'Developed type-safe frontend features for BlueHalo Enterprise Platform using ReactJS, TypeScript, Redux Toolkit, and Bootstrap.',
      ],
    },
    {
      id: 'future-interns',
      role: 'Blockchain & Crypto Intern',
      company: 'Future Interns',
      period: 'Jun 2025 – Jul 2025',
      type: 'Remote',
      highlights: [
        'Architected and deployed an ERC-20 smart contract on EVM testnet with burn mechanisms, time-locks, and automated airdrops.',
        'Tested dApps and optimized smart contract interactions via Web3 protocols.',
      ],
    },
  ] as ExperienceItem[],

  skillCategories: [
    {
      id: 'frontend',
      title: 'Frontend & Web',
      subtitle: 'Component architecture, state & responsive UI',
      skills: [
        'React.js',
        'TypeScript',
        'JavaScript (ES6+)',
        'HTML5/CSS3',
        'Redux Toolkit',
        'Tailwind CSS',
        'Bootstrap',
        'REST APIs',
      ],
    },
    {
      id: 'backend',
      title: 'Backend & Languages',
      subtitle: 'APIs, enterprise services & systems languages',
      skills: [
        'Node.js',
        'Express.js',
        'Java',
        'Spring Boot',
        'JSP',
        'Python',
        'C/C++',
        'Rust',
        'SQL',
        'JWT',
        'bcrypt',
      ],
    },
    {
      id: 'cloud',
      title: 'Cloud, DevOps & Networking',
      subtitle: 'Ubuntu cloud servers, containers & reverse proxying',
      skills: [
        'Oracle Cloud VPS',
        'Docker',
        'Docker Compose',
        'NGINX (Reverse Proxy)',
        'Tailscale',
        'Certbot (HTTPS)',
        'Ubuntu Linux',
        'Git',
        'Postman',
      ],
    },
    {
      id: 'databases-ai',
      title: 'Databases & AI',
      subtitle: 'Vector search, local LLMs & relational stores',
      skills: [
        'MongoDB',
        'MongoDB Atlas Vector Search',
        'PostgreSQL',
        'Ollama (Local LLMs)',
        'OpenAI API',
        'RAG Pipelines',
      ],
    },
    {
      id: 'blockchain',
      title: 'Blockchain & Cryptography',
      subtitle: 'Smart contracts, decentralized storage & primitives',
      skills: [
        'Solidity',
        'Hardhat',
        'Foundry',
        'Ethers.js',
        'Web3.js',
        'IPFS (Pinata)',
        'MetaMask',
        'Consensus (PoW, PoS, BFT, PBFT)',
        'RSA/ECC',
        'Merkle Trees',
      ],
    },
  ] as SkillCategory[],

  education: [
    {
      id: 'msc-mitwpu',
      degree: 'MSc in Blockchain Technology',
      institution: 'MIT World Peace University, Pune',
      period: '2024 – 2026',
      cgpa: '8.89 / 10.00',
      note: 'Focused on smart contract security, consensus protocols, cryptography, and decentralized e-voting research.',
    },
    {
      id: 'bca-gujarat',
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Gujarat University',
      period: '2021 – 2024',
      cgpa: '8.17 / 10.00',
      note: 'Core computer science foundation across Data Structures & Algorithms, DBMS, OS, Networking, C/C++, and Java.',
    },
  ] as EducationItem[],

  dsa: {
    platform: 'LeetCode',
    stat: '100+ DSA Problems Solved',
    focus: 'Arrays, Linked Lists, Trees, Graphs, Dynamic Programming & Sliding Window',
  },

  certifications: [
    {
      id: 'udemy-solidity',
      title: 'Ethereum Blockchain Developer Bootcamp with Solidity',
      issuer: 'Udemy',
      date: '2025',
    },
    {
      id: 'infosys-blockchain',
      title: 'Blockchain Program',
      issuer: 'Infosys Springboard',
      date: 'Nov 2025',
    },
    {
      id: 'google-git',
      title: 'Introduction to Git and GitHub',
      issuer: 'Google / Coursera',
      date: 'Nov 2025',
    },
    {
      id: 'letsupgrade-react',
      title: 'React Bootcamp (3 Days, NSDC Certified)',
      issuer: 'LetsUpgrade',
      date: 'Dec 2024',
    },
  ] as CertificationItem[],
};
