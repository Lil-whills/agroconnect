import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
export default function NotFound(){return <div className="not-found"><Compass/><h1>Page not found</h1><p>The page you requested may have moved or is unavailable.</p><Link className="btn btn-primary" to="/">Return home</Link></div>}
