export interface Photo {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: 'nature' | 'city' | 'abstract';
}
