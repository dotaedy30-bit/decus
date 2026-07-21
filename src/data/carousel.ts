export interface CarouselSlide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  price: string;
  action: string;
  link: string;
}

export const carouselSlides: CarouselSlide[] = [
  {
    id: 'slide-1',
    image: '/images/carousel/decus-carrosel01 (1).png',
    title: 'Decus',
    subtitle: 'Complete o brilho que é seu',
    price: 'Qualquer produto por apenas R$ 12,00',
    action: 'APROVEITE AGORA',
    link: '/categorias/tudo-por-12'
  },
  {
    id: 'slide-2',
    image: '/images/carousel/decus-carrosel01 (2).png',
    title: 'Maquiagens',
    subtitle: 'Realce sua beleza natural',
    price: 'A partir de R$ 12,00',
    action: 'VER MAQUIAGENS',
    link: '/categorias/maquiagem'
  },
  {
    id: 'slide-3',
    image: '/images/carousel/decus-carrosel01 (3).png',
    title: 'Pele e Autocuidado',
    subtitle: 'Sua pele merece o melhor',
    price: 'Todos por R$ 12,00',
    action: 'VER PRODUTOS',
    link: '/categorias/pele'
  },
  {
    id: 'slide-4',
    image: '/images/carousel/decus-carrosel01 (4).png',
    title: 'Cabelo',
    subtitle: 'Cuidados que transformam',
    price: 'A partir de R$ 12,00',
    action: 'VER CABELO',
    link: '/categorias/cabelo'
  },
  {
    id: 'slide-5',
    image: '/images/carousel/decus-carrosel01 (5).png',
    title: 'Joias e Acessórios',
    subtitle: 'O brilho que completa você',
    price: 'Todos por R$ 12,00',
    action: 'VER JOIAS',
    link: '/categorias/joias'
  }
];
