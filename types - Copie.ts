export interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
  delay: number;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  delay: number;
}

export interface NavItem {
  label: string;
  href: string;
}