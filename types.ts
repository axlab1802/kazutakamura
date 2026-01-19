export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  comment?: string;
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
}