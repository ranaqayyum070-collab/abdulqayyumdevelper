
export interface Project {
  id: string;
  title: string;
  category: 'Shopify' | 'Full-Stack' | 'SEO' | 'WordPress';
  tools: string[];
  description: string;
  result: string;
  longDescription?: string;
  keyFeatures?: string[];
  seoStrategies?: string[];
  seoMetrics?: {
    label: string;
    before: string;
    after: string;
  }[];
}

export interface NavItem {
  label: string;
  path: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
