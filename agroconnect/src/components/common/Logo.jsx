import { Sprout } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Logo({ light=false }) {
  return <Link to="/" className={`logo ${light?'logo-light':''}`}><span className="logo-mark"><Sprout size={21}/></span><span>AgroConnect</span></Link>
}
