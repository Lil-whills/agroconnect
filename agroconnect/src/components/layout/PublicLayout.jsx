import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from '../common/Logo'
import { useAuth } from '../../context/AuthContext'

export default function PublicLayout() {
  const [open,setOpen]=useState(false)
  const { user }=useAuth()
  const navigate=useNavigate()
  return <div className="public-shell">
    <header className="public-header"><div className="container nav-inner">
      <Logo/>
      <button className="mobile-menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav className={open?'nav-links open':'nav-links'}>
        <NavLink to="/" end onClick={()=>setOpen(false)}>Home</NavLink>
        <NavLink to="/community" onClick={()=>setOpen(false)}>Community</NavLink>
        <NavLink to="/news" onClick={()=>setOpen(false)}>Agricultural News</NavLink>
        <NavLink to="/about" onClick={()=>setOpen(false)}>About</NavLink>
      </nav>
      <div className="nav-actions">
        {user ? <button className="btn btn-primary" onClick={()=>navigate(user.role==='admin'?'/admin/dashboard':'/farmer/dashboard')}>Dashboard</button> : <><Link className="btn btn-ghost" to="/login">Login</Link><Link className="btn btn-primary" to="/register">Join AgroConnect</Link></>}
      </div>
    </div></header>
    <main><Outlet/></main>
    <footer className="site-footer"><div className="container footer-grid">
      <div><Logo light/><p>A community-led platform for healthier crops, stronger farming decisions and connected agricultural expertise.</p></div>
      <div><strong>Explore</strong><Link to="/community">Community</Link><Link to="/news">Agricultural News</Link><Link to="/about">About AgroConnect</Link></div>
      <div><strong>Join</strong><Link to="/register">Create an account</Link><Link to="/login">Farmer login</Link><Link to="/login">Expert login</Link></div>
      <div><strong>Contact</strong><span>community@agroconnect.demo</span><span>Ghana</span></div>
    </div><div className="container footer-bottom"><span>© 2026 AgroConnect</span><span>Frontend demonstration platform</span></div></footer>
  </div>
}
