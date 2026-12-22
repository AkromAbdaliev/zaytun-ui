import type { Category } from './categories'

interface Listing {
  id: number
  publishedAt: string
  category: Category
  title: string
  price: number
  location: string
  imageUrl: string
}

export const listings: Listing[] = [
  {
    id: 1,
    publishedAt: '2026-12-14T11:15:00+05:00',
    category: 'Electronics',
    title: 'iPhone 15 Pro',
    price: 8500000,
    location: 'Chilonzor',
    imageUrl: '/listings/iphone-15-pro.jpg',
  },
  {
    id: 2,
    publishedAt: '2026-12-17T14:45:00+05:00',
    category: 'Electronics',
    title: 'MacBook Pro',
    price: 9200000,
    location: 'Yunusobod',
    imageUrl: '/listings/macbook.jpg',
  },
  {
    id: 3,
    publishedAt: '2026-12-19T09:20:00+05:00',
    category: 'Furniture',
    title: 'Tufted lounge chair',
    price: 850000,
    location: 'Mirzo Ulug‘bek',
    imageUrl: '/listings/chair.jpg',
  },
  {
    id: 4,
    publishedAt: '2026-12-16T17:40:00+05:00',
    category: 'Sports',
    title: 'City bicycle',
    price: 2400000,
    location: 'Yakkasaroy',
    imageUrl: '/listings/bike.jpg',
  },
  {
    id: 5,
    publishedAt: '2026-12-21T18:30:00+05:00',
    category: 'Electronics',
    title: 'Wireless headphones',
    price: 1400000,
    location: 'Mirobod',
    imageUrl: '/listings/headphones.jpg',
  },
  {
    id: 6,
    publishedAt: '2026-12-15T12:05:00+05:00',
    category: 'Electronics',
    title: 'Sony camera kit',
    price: 6700000,
    location: 'Shayxontohur',
    imageUrl: '/listings/camera.jpg',
  },
  {
    id: 7,
    publishedAt: '2026-12-22T10:00:00+05:00',
    category: 'Fashion',
    title: 'Nike sneakers',
    price: 720000,
    location: 'Olmazor',
    imageUrl: '/listings/sneakers.jpg',
  },
  {
    id: 8,
    publishedAt: '2026-12-18T08:55:00+05:00',
    category: 'Fashion',
    title: 'Classic wristwatch',
    price: 950000,
    location: 'Sergeli',
    imageUrl: '/listings/watch.jpg',
  },
]
