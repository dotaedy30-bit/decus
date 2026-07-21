export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
}

export const categories: Category[] = [
  { id: 'all', name: 'Tudo por R$ 12', slug: 'tudo-por-12', image: '/images/products/maquiagem/batom-nude__12-00.webp', description: 'Todos os produtos por apenas R$ 12,00' },
  { id: 'maquiagem', name: 'Maquiagens', slug: 'maquiagem', image: '/images/products/maquiagem/paleta-de-sombras-pequena__12-00.webp', description: 'Realce sua beleza com nossas maquiagens' },
  { id: 'pele', name: 'Pele', slug: 'pele', image: '/images/products/pele/creme-estatico__12-00.png', description: 'Cuidados essenciais para sua pele' },
  { id: 'cabelo', name: 'Cabelo', slug: 'cabelo', image: '/images/products/cabelo/creme-alfa__12-00.png', description: 'Produtos para seus cabelos' },
  { id: 'cosmeticos', name: 'Cosméticos', slug: 'cosmeticos', image: '/images/products/cosmeticos/creme-corporal__12-00.webp', description: 'Cosméticos para o dia a dia' },
  { id: 'esmaltes', name: 'Esmaltes', slug: 'esmaltes', image: '/images/products/esmaltes/esmalte-rosa__12-00.webp', description: 'Cores para suas unhas' },
  { id: 'joias', name: 'Joias', slug: 'joias', image: '/images/products/joias/colar-pingente-coracao__12-00.webp', description: 'Joias delicadas e especiais' },
  { id: 'bijuterias', name: 'Bijuterias', slug: 'bijuterias', image: '/images/products/bijuterias/pulseira-delicada__12-00.webp', description: 'Acessórios que complementam seu look' },
  { id: 'acessorios', name: 'Acessórios', slug: 'acessorios', image: '/images/products/acessorios/bolsa-green-decus__12-00.png', description: 'Acessórios para todas as ocasiões' },
];
