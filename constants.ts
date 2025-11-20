import { Service, Stylist, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'The Couture Cut',
    description: 'Precision architecture for your hair. Bespoke shaping tailored to bone structure.',
    price: '$150+',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop',
    category: 'hair'
  },
  {
    id: '2',
    title: 'Illuminage Balayage',
    description: 'Hand-painted light reflection. A seamless, sun-kissed gradient of color.',
    price: '$280+',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=2000&auto=format&fit=crop',
    category: 'hair'
  },
  {
    id: '3',
    title: 'Silk Protein Therapy',
    description: 'Infuse deep hydration and mirror-like shine with our signature keratin complex.',
    price: '$350+',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=2080&auto=format&fit=crop',
    category: 'hair'
  },
  {
    id: '4',
    title: 'Ethereal Bridal',
    description: 'Timeless, camera-ready makeup artistry for your most significant moments.',
    price: '$250+',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071&auto=format&fit=crop',
    category: 'makeup'
  },
  {
    id: '5',
    title: 'Scalp Rejuvenation',
    description: 'A Japanese-inspired head spa ritual to detoxify and relax the mind.',
    price: '$180',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2000&auto=format&fit=crop',
    category: 'spa'
  },
  {
    id: '6',
    title: 'Evening Glamour',
    description: 'Red-carpet ready styling and makeup application.',
    price: '$200+',
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2069&auto=format&fit=crop',
    category: 'makeup'
  }
];

export const STYLISTS: Stylist[] = [
  {
    id: '1',
    name: 'Elena Valerius',
    role: 'Creative Director',
    specialty: 'Precision Cutting',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Julian Roux',
    role: 'Master Colorist',
    specialty: 'Blonding & Correction',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Kaori Sato',
    role: 'Texture Specialist',
    specialty: 'Silk Press & Treatments',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Victoria H.',
    text: 'Lumina is not just a salon, it is a sanctuary. The attention to detail is unmatched.',
    rating: 5
  },
  {
    id: '2',
    name: 'Alexandra M.',
    text: 'Elena completely transformed my look. I have never felt more confident.',
    rating: 5
  },
  {
    id: '3',
    name: 'Isabella G.',
    text: 'The ambiance, the service, the results. Simply perfection.',
    rating: 5
  }
];

export const PRICING_MENU = [
  { name: 'Womens Cut & Style', price: '$150+' },
  { name: 'Mens Precision Cut', price: '$95+' },
  { name: 'Blow Dry & Style', price: '$85+' },
  { name: 'Single Process Color', price: '$180+' },
  { name: 'Full Balayage', price: '$350+' },
  { name: 'Gloss & Tone', price: '$100+' },
  { name: 'Keratin Treatment', price: '$400+' },
];

export const PORTFOLIO_IMAGES = [
  'https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=2000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=2000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1521590832169-bda15f362b33?q=80&w=2000&auto=format&fit=crop',
];