import { User, UserCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function ProfileIcon({ size }: { size: number }) {
  const { user } = useAuth()
  return user ? <UserCheck size={size} /> : <User size={size} />
}
