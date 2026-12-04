import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useApp } from '../../context/AppContext'

export default function AdminProfile(){
 const {user,updateUser}=useAuth();const {updateUserRecord,notify,resetData}=useApp();const [form,setForm]=useState({name:user.name,location:user.location,farmName:user.farmName||''})
 const save=e=>{e.preventDefault();updateUser(form);updateUserRecord(user.id,form);notify('Professional profile updated')}
 const reset=()=>{if(window.confirm('Reset all demo data? This will log you out and restore seeded records.')){resetData();window.location.href='/login'}}
 return <><div className="dashboard-heading"><div><span>Professional profile</span><h1>Account settings</h1></div></div><div className="profile-grid"><aside className="profile-card"><img src={user.avatar} alt=""/><h2>{user.name}</h2><p>{user.location}</p><span>Agricultural Professional</span></aside><section className="panel profile-details"><form onSubmit={save}><h2>Profile details</h2><div className="form-grid"><label>Full name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Location<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/></label><label className="span-2">Organization<input value={form.farmName} onChange={e=>setForm({...form,farmName:e.target.value})}/></label></div><button className="btn btn-primary" type="submit">Save changes</button></form><div className="danger-zone"><h3>Demo data</h3><p>Restore the original users, reports, comments, articles and recommendations.</p><button className="btn btn-danger" onClick={reset}>Reset demo data</button></div></section></div></>
}
