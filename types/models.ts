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

export interface NavigationLink {
  label: string;
  href: string;
  action?: () => void;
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

export interface FAQItem {
  q: string;
  a: string;
}
