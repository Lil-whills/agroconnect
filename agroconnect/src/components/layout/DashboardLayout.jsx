import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { LayoutDashboard, Users, PlusCircle, Newspaper, UserRound, LogOut, Menu, X, ClipboardList, MessageSquare, Settings, Leaf } from 'lucide-react'
import Logo from '../common/Logo'
import { useAuth } from '../../context/AuthContext'

export default function DashboardLayout({ role='farmer' }) {
  const [open,setOpen]=useState(false)
  const { user,logout}=useAuth()
  const navigate=useNavigate()
  const signOut=()=>{logout();navigate('/login')}
  const farmerLinks=[
    ['/farmer/dashboard','Dashboard',LayoutDashboard],['/farmer/community','Community',Users],['/farmer/reports/new','New report',PlusCircle],['/farmer/my-reports','My reports',ClipboardList],['/farmer/news','News & tips',Newspaper],['/farmer/profile','Profile',UserRound]
  ]
  const adminLinks=[
    ['/admin/dashboard','Overview',LayoutDashboard],['/admin/reports','Manage reports',ClipboardList],['/admin/news','Agricultural news',Newspaper],['/admin/recommendations','Recommendations',Leaf],['/admin/community','Moderation',MessageSquare],['/admin/profile','Profile',Settings]
  ]
  const links=role==='admin'?adminLinks:farmerLinks
  return <div className="dashboard-shell">
    <aside className={open?'sidebar open':'sidebar'}>
      <div className="sidebar-head"><Logo/><button onClick={()=>setOpen(false)} className="sidebar-close"><X/></button></div>
      <nav>{links.map(([to,label,Icon])=> <NavLink key={to} to={to} onClick={()=>setOpen(false)}><Icon size={18}/><span>{label}</span></NavLink>)}</nav>
      <button className="logout-link" onClick={signOut}><LogOut size={18}/><span>Log out</span></button>
    </aside>
    {open && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={()=>setOpen(false)}/>}
    <div className="dashboard-main">
      <header className="dashboard-topbar"><button className="sidebar-toggle" onClick={()=>setOpen(true)}><Menu/></button><div className="topbar-right"><span className="role-pill">{role==='admin'?'Agricultural Professional':'Farmer'}</span><img src={user?.avatar} alt={user?.name}/></div></header>
      <main className="dashboard-content"><Outlet/></main>
    </div>
  </div>
}
