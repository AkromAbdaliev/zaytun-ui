import { Bike, BookOpen, Car, House, LayoutGrid, Shirt, Smartphone, Sofa } from 'lucide-react'
import { api } from './api'

export interface Category {
  id: number
  name: string
}

const styles = [
  { name: 'Electronics', shortName: 'Tech', icon: Smartphone },
  { name: 'Vehicles', shortName: 'Cars', icon: Car },
  { name: 'Property', shortName: 'Homes', icon: House },
  { name: 'Fashion', icon: Shirt },
  { name: 'Furniture', icon: Sofa },
  { name: 'Sports', icon: Bike },
  { name: 'Books', icon: BookOpen },
]

export function categoryStyle(name: string) {
  return styles.find(style => style.name === name) ?? { icon: LayoutGrid, shortName: undefined }
}

export async function fetchCategories(signal: AbortSignal): Promise<Category[]> {
  const response = await api('/category', { signal })
  const categories: Category[] = await response.json()
  const order = styles.map(style => style.name)
  const rank = (name: string) => order.includes(name) ? order.indexOf(name) : order.length
  return categories.sort((a, b) => rank(a.name) - rank(b.name) || a.name.localeCompare(b.name))
}

export const tashkentDistricts = [
  'Bektemir', 'Chilonzor', 'Mirobod', 'Mirzo Ulug‘bek', 'Olmazor', 'Sergeli',
  'Shayxontohur', 'Uchtepa', 'Yakkasaroy', 'Yangi Hayot', 'Yashnobod', 'Yunusobod',
]
