
import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Custom Shopify Store Development',
    category: 'Shopify',
    tools: ['Shopify', 'Liquid', 'CSS3', 'Payment Gateways'],
    description: 'Designed a fully custom theme with advanced product filtering and API integrations.',
    result: 'Successfully launched a scalable store with zero downtime and optimized checkout flow.',
    longDescription: 'This project involved a complete rebuild of a legacy eCommerce store. We migrated thousands of products while maintaining SEO rankings and implemented a custom Liquid architecture to improve loading speeds by 40%.',
    keyFeatures: [
      'Custom Ajax Cart implementation',
      'Advanced Metaobject-driven product filtering',
      'Multi-currency and multi-language support',
      'Integrated Klaviyo for automated marketing'
    ],
    seoStrategies: [
      'Automated WebP image conversion for all product assets',
      'JSON-LD Schema implementation for Product & FAQ snippets',
      'Minification and bundling of theme JavaScript files',
      'Critical path CSS optimization for ATF (Above The Fold) content'
    ],
    seoMetrics: [
      { label: 'Largest Contentful Paint (LCP)', before: '3.8s', after: '1.2s' },
      { label: 'Mobile SEO Performance Score', before: '62', after: '96' },
      { label: 'Organic Keyword Ranking (Avg)', before: 'Pos 42', after: 'Pos 12' }
    ]
  },
  {
    id: '2',
    title: 'Speed Optimization & Technical SEO Audit',
    category: 'SEO',
    tools: ['Google PageSpeed', 'WordPress', 'SEO Audit Tools'],
    description: 'Performed deep technical audits to fix crawl errors and reduce server response time.',
    result: 'Improved organic ranking and reduced bounce rate by 25%.',
    longDescription: 'Deep-dive audit into Core Web Vitals. We identified and resolved render-blocking resources, optimized image delivery using NextGen formats, and implemented advanced caching strategies.',
    keyFeatures: [
      'LCP reduced from 4.2s to 1.1s',
      'Critical CSS generation',
      'Comprehensive Schema.org markup',
      'Database cleanup and query optimization'
    ],
    seoStrategies: [
      'Implemented HTTP/2 Push for critical assets',
      'Resolved 404 crawl errors and established 301 redirect map',
      'Optimized server-side caching using Redis',
      'Leveraged Browser Caching for static assets with long TTL'
    ],
    seoMetrics: [
      { label: 'Cumulative Layout Shift (CLS)', before: '0.45', after: '0.04' },
      { label: 'Total Blocking Time (TBT)', before: '950ms', after: '120ms' },
      { label: 'Avg Page Load Time', before: '5.2s', after: '1.8s' }
    ]
  },
  {
    id: '3',
    title: 'MERN Stack Web Applications',
    category: 'Full-Stack',
    tools: ['React.js', 'Node.js', 'MongoDB', 'Express'],
    description: 'Developed fully responsive web applications for international clients with complex logic.',
    result: 'Delivered high-performance solutions with 90+ PageSpeed scores.',
    longDescription: 'A custom dashboard for real-estate management. Built with React and Redux for state management, and a robust Node/Express backend with JWT authentication and Role-Based Access Control (RBAC).',
    keyFeatures: [
      'Real-time data synchronization with WebSockets',
      'Automated PDF report generation',
      'Secure payment processing with Stripe Connect',
      'Microservices architecture for scalability'
    ],
    seoStrategies: [
      'Server-Side Rendering (SSR) for dynamic listing pages',
      'Dynamic OpenGraph meta tags for social sharing optimization',
      'Semantic HTML5 structure for better bot readability',
      'XML Sitemap automation for deep-linked properties'
    ],
    seoMetrics: [
      { label: 'First Contentful Paint (FCP)', before: '2.4s', after: '0.8s' },
      { label: 'Google Search Console Impressions', before: '12k/mo', after: '45k/mo' },
      { label: 'Domain Authority (Targeted)', before: 'DA 15', after: 'DA 28' }
    ]
  }
];

export const TESTIMONIALS = [
  {
    name: "Marcus Aurelius",
    company: "Bloom Ecom",
    role: "Founder",
    text: "Abdul's deep technical knowledge of Shopify and SEO results in actual, measurable business growth. Our conversion rate increased by 2.5% within the first month.",
    rating: 5,
    avatar: "https://picsum.photos/id/1011/100/100"
  },
  {
    name: "Sarah Jenkins",
    company: "Nexus Digital",
    role: "Marketing Director",
    text: "Our bounce rate dropped significantly after the technical SEO audit. Page speed is now in the top 1% of our industry. Absolute professional to work with.",
    rating: 5,
    avatar: "https://picsum.photos/id/1027/100/100"
  },
  {
    name: "James Wilson",
    company: "Craft & Co",
    role: "E-com Director",
    text: "The MERN stack dashboard Abdul built for us is seamless. It handles complex data streams with zero latency. Highly recommended for full-stack projects.",
    rating: 5,
    avatar: "https://picsum.photos/id/1062/100/100"
  },
  {
    name: "Michael Chen",
    company: "Velocity Tech",
    role: "CTO",
    text: "Exceptional integration skills. He managed to link our legacy ERP with a modern Shopify frontend perfectly. A true asset to any technical project.",
    rating: 5,
    avatar: "https://picsum.photos/id/1074/100/100"
  }
];

export const SKILLS = {
  development: [
    'Shopify Development', 'WordPress Development', 'Full-Stack Web Development', 
    'MERN Stack (React, Node.js)', 'PHP & MySQL', 'Liquid (Shopify)', 'JavaScript (ES6+)'
  ],
  optimization: [
    'Technical SEO', 'Website Speed Optimization', 'Core Web Vitals', 'Conversion Rate Optimization (CRO)'
  ],
  tools: [
    'VS Code', 'Git/GitHub', 'Canva', 'Photoshop', 'Stripe/PayPal Integration'
  ]
};

export const SKILL_REVIEWS = {
  development: {
    text: "Abdul's Shopify themes are clean, modular, and incredibly fast. A true specialist in eCommerce architecture.",
    author: "James W., E-com Director",
    rating: 5
  },
  optimization: {
    text: "Our bounce rate dropped significantly after the technical SEO audit. Page speed is now in the top 1% of our industry.",
    author: "Sarah L., Marketing Lead",
    rating: 5
  },
  tools: {
    text: "Excellent integration of complex payment gateways and custom APIs. His workflow with Git and VS Code is seamless.",
    author: "Michael T., Tech Founder",
    rating: 5
  }
};

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Skills', path: '/skills' },
  { label: 'Experience', path: '/experience' },
  { label: 'Contact', path: '/contact' }
];
