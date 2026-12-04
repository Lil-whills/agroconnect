import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useApp } from '../../context/AppContext'

export default function RegisterPage(){
 const [form,setForm]=useState({name:'',email:'',password:'',confirm:'',location:'',farmName:'',crops:''});const [error,setError]=useState('')
 const {register}=useAuth();const {addUser,notify}=useApp();const navigate=useNavigate()
 const set=(key,value)=>setForm(v=>({...v,[key]:value}))
 const submit=e=>{e.preventDefault();if(!form.name||!form.email||!form.password||!form.location||!form.crops){setError('Please complete all required fields.');return}if(form.password.length<8){setError('Password must be at least 8 characters.');return}if(form.password!==form.confirm){setError('Passwords do not match.');return}const details={...form,crops:form.crops.split(',').map(v=>v.trim()).filter(Boolean)};const user=register(details);addUser(user);notify('Your farmer account has been created.');navigate('/farmer/dashboard')}
 return <form className="auth-card register-card" onSubmit={submit}><span className="eyebrow">Join the community</span><h1>Create your farmer account</h1><p>Connect with farmers and agricultural professionals.</p>{error&&<div className="form-error">{error}</div>}
 <div className="form-grid"><label>Full name *<input value={form.name} onChange={e=>set('name',e.target.value)} placeholder="Your full name"/></label><label>Email address *<input type="email" value={form.email} onChange={e=>set('email',e.target.value)} placeholder="you@example.com"/></label><label>Password *<input type="password" value={form.password} onChange={e=>set('password',e.target.value)} placeholder="At least 8 characters"/></label><label>Confirm password *<input type="password" value={form.confirm} onChange={e=>set('confirm',e.target.value)} placeholder="Repeat password"/></label><label>Location *<input value={form.location} onChange={e=>set('location',e.target.value)} placeholder="Town or region"/></label><label>Farm name<input value={form.farmName} onChange={e=>set('farmName',e.target.value)} placeholder="Optional"/></label><label className="span-2">Primary crops *<input value={form.crops} onChange={e=>set('crops',e.target.value)} placeholder="Maize, Tomato, Pepper"/></label></div><button className="btn btn-primary btn-full" type="submit">Create account</button><p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p></form>
}
