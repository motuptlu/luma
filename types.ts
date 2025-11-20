export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
  category: 'hair' | 'spa' | 'makeup';
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  image: string;
  specialty: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}