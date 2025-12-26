// Brand types
export interface Brand {
  id: string;
  slug: 'suntop' | 'suncola' | 'sunquick';
  name: string;
  tagline: string;
  description: string;
  color: string;
  logo: string;
  heroImage: string;
  products: Product[];
}

// Product types
export interface Product {
  id: string;
  slug: string;
  name: string;
  brandId: string;
  flavor: string;
  size: string;
  description: string;
  nutritionInfo: NutritionInfo;
  image: string;
  gallery: string[];
}

export interface NutritionInfo {
  calories: number;
  sugar: number;
  vitaminC?: number;
  servingSize: string;
}

// Job types
export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract';
  description: string;
  requirements: string[];
  benefits: string[];
  postedAt: string;
  closingDate?: string;
}

export interface JobApplication {
  jobId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  resume: File;
  coverLetter?: string;
  portfolioUrl?: string;
  linkedinUrl?: string;
}

// News types
export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  publishedAt: string;
  author?: string;
}

// Team member types
export interface TeamMember {
  id: string;
  name: string;
  title: string;
  bio: string;
  image: string;
  linkedinUrl?: string;
}

// Certification types
export interface Certification {
  id: string;
  name: string;
  description: string;
  year: number;
  logo: string;
}

// Contact form types
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  inquiryType: 'general' | 'sales' | 'distribution' | 'careers' | 'media';
  message: string;
}

// Timeline event types
export interface TimelineEvent {
  year: number;
  title: string;
  description: string;
  image?: string;
}

// Navigation types
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}
