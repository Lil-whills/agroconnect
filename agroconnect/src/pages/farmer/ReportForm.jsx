import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ImageUpload from '../../components/common/ImageUpload'
import { useAuth } from '../../context/AuthContext'
import { useApp } from '../../context/AppContext'

export default function ReportForm(){
 const {id}=useParams();const editing=Boolean(id);const {user}=useAuth();const {reports,addReport,updateReport,createId,notify}=useApp();const existing=reports.find(r=>r.id===id)
 const [form,setForm]=useState(existing?{title:existing.title,crop:existing.crop,category:existing.category,variety:existing.variety||'',location:existing.location,description:existing.description,started:existing.started||'',status:existing.status}:{title:'',crop:'',category:'',variety:'',location:'',description:'',started:'',status:'Needs review'});const [images,setImages]=useState(existing?.images||[]);const [error,setError]=useState('')
 const set=(k,v)=>setForm(f=>({...f,[k]:v}))
 const submit=e=>{e.preventDefault();if(!form.title||!form.crop||!form.category||!form.location||!form.description){setError('Complete all required fields.');return}if(!images.length){setError('Add at least one crop image.');return}const record={...form,images,authorId:user.id,helpful:existing?.helpful||0,createdAt:existing?.createdAt||new Date().toISOString(),id:editing?id:createId('r')};if(editing)updateReport(id,record);else addReport(record);notify(editing?'Report updated successfully.':'Report submitted successfully.');navigate(user.role==='admin'?`/admin/reports/${record.id}`:`/farmer/reports/${record.id}`)}
 const navigate=useNavigate()
 return <div className="form-page"><div className="dashboard-heading"><div><span>Crop report</span><h1>{editing?'Edit report':'Submit a crop problem'}</h1><p>Share clear details and recent photographs.</p></div></div><form className="panel report-form" onSubmit={submit}>{error&&<div className="form-error">{error}</div>}<div className="form-grid">
 <label className="span-2">Report title *<input value={form.title} onChange={e=>set('title',e.target.value)} placeholder="Briefly describe the issue"/></label>
 <label>Crop type *<select value={form.crop} onChange={e=>set('crop',e.target.value)}><option value="">Select crop</option>{['Maize','Tomato','Cassava','Pepper','Plantain','Rice','Soybean','Vegetables','Cocoa'].map(v=><option key={v}>{v}</option>)}</select></label>
 <label>Problem category *<select value={form.category} onChange={e=>set('category',e.target.value)}><option value="">Select category</option>{['Fungal Disease','Bacterial Disease','Viral Disease','Pest Infestation','Nutrient Deficiency','General Crop Health'].map(v=><option key={v}>{v}</option>)}</select></label>
 <label>Crop variety<input value={form.variety} onChange={e=>set('variety',e.target.value)} placeholder="Optional"/></label><label>Location *<input value={form.location} onChange={e=>set('location',e.target.value)} placeholder="Town or district"/></label>
 <label className="span-2">When did the problem start?<input type="date" value={form.started} onChange={e=>set('started',e.target.value)}/></label><label className="span-2">Description of symptoms *<textarea rows="5" value={form.description} onChange={e=>set('description',e.target.value)} placeholder="Describe the affected area, pattern and when it changed."/></label>
 <div className="span-2"><label>Crop images *</label><ImageUpload images={images} setImages={setImages}/></div></div><div className="form-actions"><button type="button" className="btn btn-outline" onClick={()=>navigate(-1)}>Cancel</button><button type="submit" className="btn btn-primary">{editing?'Save changes':'Submit report'}</button></div></form></div>
}
