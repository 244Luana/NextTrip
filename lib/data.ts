export interface Destination {
  id: string
  name: string
  location: string
  image: string
  rating: number
  reviews: number
  price: string
  category: string[]
  description: string
  highlights: string[]
}

export interface Activity {
  id: string
  name: string
  location: string
  image: string
  rating: number
  price: string
  duration: string
  category: string
  description: string
}

export interface Restaurant {
  id: string
  name: string
  location: string
  image: string
  rating: number
  cuisine: string
  priceRange: string
  description: string
}

export interface Hotel {
  id: string
  name: string
  location: string
  image: string
  rating: number
  pricePerNight: string
  amenities: string[]
  description: string
}

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'São Paulo',
    location: 'Brasil',
    image: 'https://images.unsplash.com/photo-1543059080-f9b1272213d5?w=800&q=80',
    rating: 4.7,
    reviews: 2340,
    price: 'R$ 150/dia',
    category: ['cultural', 'gastronomico', 'negocios'],
    description: 'A maior cidade da América do Sul, repleta de cultura, gastronomia e vida noturna.',
    highlights: ['MASP', 'Paulista', 'Vila Madalena', 'Liberdade']
  },
  {
    id: '2',
    name: 'Rio de Janeiro',
    location: 'Brasil',
    image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800&q=80',
    rating: 4.9,
    reviews: 4520,
    price: 'R$ 200/dia',
    category: ['relaxamento', 'aventura', 'cultural'],
    description: 'A cidade maravilhosa com praias icônicas e paisagens de tirar o fôlego.',
    highlights: ['Cristo Redentor', 'Copacabana', 'Pão de Açúcar', 'Lapa']
  },
  {
    id: '3',
    name: 'Florianópolis',
    location: 'Brasil',
    image: 'https://images.unsplash.com/photo-1552478977-6c6e91c1e3fc?w=800&q=80',
    rating: 4.8,
    reviews: 1890,
    price: 'R$ 180/dia',
    category: ['relaxamento', 'aventura', 'gastronomico'],
    description: 'Ilha da Magia com mais de 40 praias paradisíacas e natureza exuberante.',
    highlights: ['Praia do Campeche', 'Lagoa da Conceição', 'Joaquina', 'Santo Antônio']
  },
  {
    id: '4',
    name: 'Salvador',
    location: 'Brasil',
    image: 'https://images.unsplash.com/photo-1589012123309-ec56b3e562e1?w=800&q=80',
    rating: 4.6,
    reviews: 2100,
    price: 'R$ 140/dia',
    category: ['cultural', 'relaxamento', 'gastronomico'],
    description: 'Capital da alegria, rica em história, cultura afro-brasileira e praias lindas.',
    highlights: ['Pelourinho', 'Farol da Barra', 'Mercado Modelo', 'Elevador Lacerda']
  },
  {
    id: '5',
    name: 'Gramado',
    location: 'Brasil',
    image: 'https://images.unsplash.com/photo-1581084324491-f5fc6a2e87a7?w=800&q=80',
    rating: 4.8,
    reviews: 3200,
    price: 'R$ 250/dia',
    category: ['relaxamento', 'gastronomico', 'cultural'],
    description: 'Cidade europeia no Brasil, perfeita para casais e amantes de chocolate.',
    highlights: ['Lago Negro', 'Rua Coberta', 'Mini Mundo', 'Natal Luz']
  },
  {
    id: '6',
    name: 'Fernando de Noronha',
    location: 'Brasil',
    image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800&q=80',
    rating: 4.9,
    reviews: 890,
    price: 'R$ 500/dia',
    category: ['aventura', 'relaxamento'],
    description: 'Paraíso ecológico com as praias mais bonitas do Brasil e vida marinha única.',
    highlights: ['Baía do Sancho', 'Mergulho', 'Trilhas', 'Golfinhos']
  },
]

export const activities: Activity[] = [
  {
    id: '1',
    name: 'Tour Gastronômico Vila Madalena',
    location: 'São Paulo',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    rating: 4.9,
    price: 'R$ 180',
    duration: '4 horas',
    category: 'gastronomico',
    description: 'Explore os melhores restaurantes e bares da Vila Madalena com guia especializado.'
  },
  {
    id: '2',
    name: 'Trilha Pedra da Gávea',
    location: 'Rio de Janeiro',
    image: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=800&q=80',
    rating: 4.7,
    price: 'R$ 150',
    duration: '6 horas',
    category: 'aventura',
    description: 'Aventura radical com vista panorâmica do Rio de Janeiro.'
  },
  {
    id: '3',
    name: 'City Tour Histórico',
    location: 'Salvador',
    image: 'https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?w=800&q=80',
    rating: 4.8,
    price: 'R$ 120',
    duration: '3 horas',
    category: 'cultural',
    description: 'Conheça a história e cultura do Pelourinho com guia local.'
  },
  {
    id: '4',
    name: 'Passeio de Escuna',
    location: 'Florianópolis',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    rating: 4.6,
    price: 'R$ 200',
    duration: '5 horas',
    category: 'relaxamento',
    description: 'Navegue pelas praias mais bonitas da ilha com paradas para mergulho.'
  },
  {
    id: '5',
    name: 'Tour Vinícolas',
    location: 'Gramado',
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80',
    rating: 4.9,
    price: 'R$ 280',
    duration: '6 horas',
    category: 'gastronomico',
    description: 'Degustação de vinhos nas melhores vinícolas da Serra Gaúcha.'
  },
  {
    id: '6',
    name: 'Mergulho com Tartarugas',
    location: 'Fernando de Noronha',
    image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=800&q=80',
    rating: 5.0,
    price: 'R$ 450',
    duration: '3 horas',
    category: 'aventura',
    description: 'Experiência única de mergulho com tartarugas e vida marinha.'
  },
]

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'A Casa do Porco',
    location: 'São Paulo',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    rating: 4.9,
    cuisine: 'Brasileira',
    priceRange: 'R$$ - R$$$',
    description: 'Restaurante premiado especializado em carne de porco.'
  },
  {
    id: '2',
    name: 'Confeitaria Colombo',
    location: 'Rio de Janeiro',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
    rating: 4.8,
    cuisine: 'Confeitaria',
    priceRange: 'R$$ - R$$$',
    description: 'Confeitaria histórica com ambiente belle époque.'
  },
  {
    id: '3',
    name: 'Ostradamus',
    location: 'Florianópolis',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    rating: 4.7,
    cuisine: 'Frutos do Mar',
    priceRange: 'R$$$',
    description: 'Ostras frescas e frutos do mar com vista para a lagoa.'
  },
  {
    id: '4',
    name: 'Origem',
    location: 'Salvador',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80',
    rating: 4.9,
    cuisine: 'Contemporânea',
    priceRange: 'R$$$',
    description: 'Alta gastronomia baiana em ambiente sofisticado.'
  },
]

export const hotels: Hotel[] = [
  {
    id: '1',
    name: 'Hotel Unique',
    location: 'São Paulo',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    rating: 4.8,
    pricePerNight: 'R$ 850',
    amenities: ['Piscina', 'Spa', 'Restaurante', 'Academia'],
    description: 'Hotel icônico com arquitetura premiada e vista panorâmica.'
  },
  {
    id: '2',
    name: 'Copacabana Palace',
    location: 'Rio de Janeiro',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
    rating: 4.9,
    pricePerNight: 'R$ 1.200',
    amenities: ['Praia', 'Piscina', 'Spa', 'Butler'],
    description: 'O hotel mais icônico do Rio, à beira-mar em Copacabana.'
  },
  {
    id: '3',
    name: 'Pousada dos Sonhos',
    location: 'Florianópolis',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
    rating: 4.7,
    pricePerNight: 'R$ 450',
    amenities: ['Vista Mar', 'Café da Manhã', 'Wi-Fi', 'Estacionamento'],
    description: 'Pousada charmosa com vista para as dunas da Joaquina.'
  },
  {
    id: '4',
    name: 'Pousada Maravilha',
    location: 'Fernando de Noronha',
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80',
    rating: 5.0,
    pricePerNight: 'R$ 2.500',
    amenities: ['Vista Mar', 'Piscina', 'Spa', 'Transfer'],
    description: 'Luxo exclusivo com vista para o Morro Dois Irmãos.'
  },
]

export const filterCategories = [
  { id: 'todos', label: 'Todos', icon: 'Sparkles' },
  { id: 'cultural', label: 'Cultural', icon: 'Building2' },
  { id: 'aventura', label: 'Aventura', icon: 'Mountain' },
  { id: 'relaxamento', label: 'Relaxamento', icon: 'Palmtree' },
  { id: 'gastronomico', label: 'Gastronomia', icon: 'Utensils' },
  { id: 'restaurantes', label: 'Restaurantes', icon: 'UtensilsCrossed' },
  { id: 'hoteis', label: 'Hotéis', icon: 'Bed' },
]
