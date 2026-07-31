import { SolutionItem, IndustryItem } from '../types';

import softwareDevImg from '../assets/images/blue_hero_dashboard_1785417882273.jpg';
import aiChipImg from '../assets/images/blue_ai_chip_1785417919901.jpg';
import cloudServerImg from '../assets/images/blue_cloud_server_1785417943874.jpg';
import mobilePlatformImg from '../assets/images/blue_mobile_platform_1785420000000_jpg_1785419914616.jpg';
import partnershipTechTeamImg from '../assets/images/partnership_tech_team_1785489419311.jpg';
import runningCyberRobotImg from '../assets/images/running_cyber_robot_1785489556508.jpg';

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    category: 'Software Engineering',
    shortDesc: 'Scalable software solutions tailored to your business requirements to automate processes, improve productivity, and create new digital capabilities.',
    fullDesc: 'We build robust, enterprise-grade software engineered specifically for your organizational workflow. From mission-critical internal systems to high-performance SaaS platforms, our engineering team ensures seamless scalability, rock-solid security, and future-proof extensibility.',
    features: [
      'Enterprise Software Applications',
      'Business Management Systems (ERP/CRM)',
      'Custom Web Applications',
      'SaaS Platforms & Multi-tenant Architecture',
      'API Development & Third-Party Integration'
    ],
    iconName: 'Code2',
    image: softwareDevImg,
    themeColor: 'green'
  },
  {
    id: 'web-mobile',
    title: 'Web & Mobile Application Development',
    category: 'Digital Platforms',
    shortDesc: 'Modern digital platforms that deliver seamless experiences across web and mobile devices with native performance and responsive design.',
    fullDesc: 'Deliver delightful, high-converting digital touchpoints to your audience. We craft lightning-fast corporate web platforms, feature-rich customer portals, and intuitive cross-platform mobile applications using modern frameworks.',
    features: [
      'Corporate Websites & Portals',
      'E-Commerce Platforms & Payment Gateways',
      'Customer & Vendor Portals',
      'Native & Cross-Platform Mobile Applications',
      'Progressive Web Apps (PWAs)'
    ],
    iconName: 'Smartphone',
    image: mobilePlatformImg,
    themeColor: 'red'
  },
  {
    id: 'ai-automation',
    title: 'AI & Intelligent Automation',
    category: 'Artificial Intelligence',
    shortDesc: 'Leverage Artificial Intelligence to improve decision-making, automate complex operations, and unlock transformative new business opportunities.',
    fullDesc: 'Transform operational data into competitive advantage. We integrate state-of-the-art AI models, intelligent chatbots, automated document processing, and predictive analytics platforms directly into your business workflows.',
    features: [
      'AI-Powered Enterprise Applications',
      'Intelligent Process Automation (RPA + AI)',
      'Custom AI Chatbots & Virtual Assistants',
      'Advanced Data Analytics & Visualization',
      'Business Intelligence (BI) Platforms'
    ],
    iconName: 'Cpu',
    image: aiChipImg,
    themeColor: 'pink'
  },
  {
    id: 'cloud-solutions',
    title: 'Cloud Solutions & DevOps',
    category: 'Cloud Infrastructure',
    shortDesc: 'Secure and scalable cloud solutions that support business growth, elasticity, operational efficiency, and zero-downtime deployments.',
    fullDesc: 'Migrate with confidence and scale without limits. Our cloud architects design resilient infrastructure on AWS, Google Cloud, and Azure, optimizing performance, cost-efficiency, and enterprise security compliance.',
    features: [
      'Cloud Application Development & Containerization',
      'Seamless Cloud Migration & Modernization',
      'Cloud Infrastructure Solutions (Terraform, Kubernetes)',
      'Enterprise System Integration',
      'Digital Platform Deployment & CI/CD Pipelines'
    ],
    iconName: 'Cloud',
    image: cloudServerImg,
    themeColor: 'brown'
  },
  {
    id: 'blockchain-tech',
    title: 'Blockchain & Emerging Technologies',
    category: 'Web3 & Security',
    shortDesc: 'Explore emerging technologies to create secure, immutable, transparent, and innovative digital ecosystems for modern enterprises.',
    fullDesc: 'Empower your business with decentralized trust, secure smart contracts, and high-integrity ledger systems designed for next-generation financial and verification use cases.',
    features: [
      'Blockchain Applications & DApps',
      'Smart Contract Design & Security Auditing',
      'Secure Digital Asset Platforms',
      'Web3 & Distributed Ledger Integration'
    ],
    iconName: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80',
    themeColor: 'green'
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design & Digital Experience',
    category: 'Design & Product',
    shortDesc: 'Great technology starts with great experiences. Our design team creates intuitive and engaging digital experiences that improve usability.',
    fullDesc: 'We combine human-centered design principles with stunning visual aesthetics to create digital products that users love. From comprehensive design systems to interactive rapid prototyping, we bridge business goals with exceptional user satisfaction.',
    features: [
      'User Interface (UI) Design & Design Systems',
      'User Experience (UX) Research & Wireframing',
      'End-to-End Product Design',
      'Interactive Prototyping & Usability Testing',
      'Immersive Digital Experience Design'
    ],
    iconName: 'Layout',
    image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80',
    themeColor: 'red'
  }
];

export const INDUSTRIES: IndustryItem[] = [
  {
    name: 'Technology Companies',
    description: 'Scaling software engineering capacity, cloud infrastructure, and AI features for tech disruptors.',
    iconName: 'Laptop',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80',
    secondaryImage: softwareDevImg,
    themeColor: 'green'
  },
  {
    name: 'Financial Services',
    description: 'Building secure payment gateways, blockchain ledgers, compliance engines, and automated reporting.',
    iconName: 'Landmark',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80',
    secondaryImage: cloudServerImg,
    themeColor: 'red'
  },
  {
    name: 'Healthcare',
    description: 'Developing HIPAA/PDPA-compliant patient portals, telemedicine apps, and secure medical data management.',
    iconName: 'HeartPulse',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    secondaryImage: aiChipImg,
    themeColor: 'pink'
  },
  {
    name: 'Retail & E-Commerce',
    description: 'High-traffic e-commerce storefronts, inventory syncing, POS integration, and personalized AI recommendation engines.',
    iconName: 'ShoppingBag',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=600&q=80',
    secondaryImage: mobilePlatformImg,
    themeColor: 'brown'
  },
  {
    name: 'Professional Services',
    description: 'Streamlining client onboarding, document management workflows, and custom enterprise resource planning.',
    iconName: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80',
    secondaryImage: partnershipTechTeamImg,
    themeColor: 'green'
  },
  {
    name: 'Manufacturing & Logistics',
    description: 'IoT sensor integration, supply chain tracking dashboards, and automated operational management systems.',
    iconName: 'Truck',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
    secondaryImage: cloudServerImg,
    themeColor: 'red'
  },
  {
    name: 'Startups & Growing Businesses',
    description: 'Rapid MVP development, technical roadmapping, scalable architecture, and full-stack product launches.',
    iconName: 'Rocket',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    secondaryImage: runningCyberRobotImg,
    themeColor: 'pink'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'End-to-End Digital Capability',
    desc: 'From initial strategic roadmapping and UX design to robust software engineering and cloud deployment, we handle the complete lifecycle.',
    icon: 'Layers',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
    secondaryImage: softwareDevImg,
    themeColor: 'green' as const
  },
  {
    title: 'Modern Technology Expertise',
    desc: 'Leveraging cutting-edge stacks including React, Node.js, Cloud Native infrastructure, and advanced generative AI models.',
    icon: 'Zap',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    secondaryImage: aiChipImg,
    themeColor: 'red' as const
  },
  {
    title: 'Business-Focused Solutions',
    desc: 'We prioritize measurable ROI, workflow automation, and operational efficiency improvements tailored to your financial goals.',
    icon: 'TrendingUp',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    secondaryImage: cloudServerImg,
    themeColor: 'pink' as const
  },
  {
    title: 'Scalable & Secure Development',
    desc: 'Engineering software designed for future enterprise expansion with stringent data privacy and security standards.',
    icon: 'Lock',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80',
    secondaryImage: mobilePlatformImg,
    themeColor: 'brown' as const
  },
  {
    title: 'Long-Term Technology Partnership',
    desc: 'We stand by your side throughout your digital transformation journey with dedicated maintenance and continuous optimization.',
    icon: 'Users',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80',
    secondaryImage: partnershipTechTeamImg,
    themeColor: 'green' as const
  }
];
