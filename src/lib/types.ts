export type Hours = {
  days: string;
  time: string;
};

export type Social = {
  facebook: string;
  instagram: string;
  line: string;
};

export type Business = {
  name: string;
  tagline: string;
  about: string;
  address: string;
  phone: string;
  email: string;
  mapUrl: string;
  hours: Hours[];
  social: Social;
};

export type Hero = {
  heading: string;
  subheading: string;
  ctaText: string;
  ctaHref: string;
};

export type Promotion = {
  id: string;
  title: string;
  description: string;
  badge: string;
  price: string;
  active: boolean;
};

export type MenuItem = {
  id: string;
  category: string;
  name: string;
  description: string;
  price: string;
};

export type SiteContent = {
  business: Business;
  hero: Hero;
  promotions: Promotion[];
  menu: MenuItem[];
};
