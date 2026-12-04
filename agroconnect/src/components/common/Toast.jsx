import { CheckCircle2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function Toast() {
  const { toast } = useApp()
  if (!toast) return null
  return <div className="toast"><CheckCircle2 size={19}/>{toast}</div>
}
