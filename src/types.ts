export interface Service {
  id: string;
  title: string;
  description: string;
  typicalTime: string;
  basePrice: string;
  features: string[];
  icon: string; // Icon name from lucide-react
}

export interface PricingPlan {
  id: string;
  name: string;
  priceRange: string;
  minPrice: number;
  maxPrice: number;
  timeline: string;
  features: string[];
  description: string;
  badge?: string;
}

export interface AddOn {
  id: string;
  name: string;
  priceRange: string;
  minPrice: number;
  maxPrice: number;
  description: string;
}

export interface MaintenancePlan {
  id: string;
  name: string;
  priceRange: string;
  description: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  client: string;
  year: string;
  imageAlt: string;
  bgGradient: string; // e.g., from-indigo-900 to-slate-900
  techStack: string[];
  link?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  details: string;
}
