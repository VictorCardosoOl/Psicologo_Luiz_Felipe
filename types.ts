import React from 'react';

export interface ServiceItem {
  id?: string;
  title: string;
  description: string;
  icon: string;
  symptoms?: string;
  tccRole?: string;
  actionText?: string;
  actionLink?: string;
  colorClass?: string;
  imageUrl?: string;
}

export interface Testimonial {
  name: string;
  text: string;
  role?: string;
}

export interface NavigationLink {
  label: string;
  href: string;
  action?: () => void;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // HTML or Markdown string
  readTime: string;
  date: string;
  category: string;
  imageUrl?: string;
}

export interface AnxietyType {
  title: string;
  shortDesc: string;
  symptoms: string[];
  icon: string;
}

export interface SymptomScenario {
  id: string;
  triggerPhrase: string;
  disorderName: string;
  description: string;
  tccApproach: string;
  icon: string;
  colorClass: string;
  bgClass: string;
  borderColor: string;
}
