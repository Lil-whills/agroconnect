import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import Logo from '../../components/common/Logo'

export default function LoginPage(){
 const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [show,setShow]=useState(false);const [error,setError]=useState('')
 const {login}=useAuth();const navigate=useNavigate()
 const submit=(e)=>{e.preventDefault(); if(!email||!password){setError('Enter both email and password.');return};const result=login(email,password);if(!result.ok){setError(result.message);return};navigate(result.user.role==='admin'?'/admin/dashboard':'/farmer/dashboard')}
 const demo=(role)=>{const e=role==='admin'?'expert@agroconnect.demo':'farmer@agroconnect.demo';const result=login(e,'password123');if(result.ok)navigate(role==='admin'?'/admin/dashboard':'/farmer/dashboard')}
 return <form className="auth-card" onSubmit={submit}><Link className="auth-mobile-logo" to="/"><Logo/></Link><span className="eyebrow">Welcome back</span><h1>Log in to AgroConnect</h1><p>Continue to your farmer or professional workspace.</p>{error&&<div className="form-error">{error}</div>}
 <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
 <label>Password<div className="password-input"><input type={show?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password"/><button type="button" onClick={()=>setShow(!show)}>{show?<EyeOff/>:<Eye/>}</button></div></label>
 <button className="btn btn-primary btn-full" type="submit">Log in</button><div className="demo-divider"><span>or try a demo account</span></div><div className="demo-actions"><button type="button" className="btn btn-outline" onClick={()=>demo('farmer')}>Farmer demo</button><button type="button" className="btn btn-outline" onClick={()=>demo('admin')}>Professional demo</button></div><p className="auth-switch">New to AgroConnect? <Link to="/register">Create an account</Link></p></form>
}
