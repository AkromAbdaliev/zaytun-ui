import { Bike, BookOpen, Car, House, Shirt, Smartphone, Sofa } from 'lucide-react'

export const categories = [
  { name: 'Electronics', shortName: 'Tech', icon: Smartphone },
  { name: 'Vehicles', shortName: 'Cars', icon: Car },
  { name: 'Property', shortName: 'Homes', icon: House },
  { name: 'Fashion', icon: Shirt },
  { name: 'Furniture', icon: Sofa },
  { name: 'Sports', icon: Bike },
  { name: 'Books', icon: BookOpen },
] as const

export type Category = typeof categories[number]['name']
