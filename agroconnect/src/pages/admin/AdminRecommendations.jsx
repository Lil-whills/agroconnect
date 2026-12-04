import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useAuth } from '../../context/AuthContext'

export default function AdminRecommendations(){
 const {recommendations,addRecommendation,updateRecommendation,deleteRecommendation,createId,notify}=useApp();const {user}=useAuth();const blank={title:'',description:'',crop:'All crops',category:''};const [editing,setEditing]=useState(null);const [form,setForm]=useState(blank)
 const open=(r)=>{setEditing(r?.id||'new');setForm(r||blank)}
 const save=e=>{e.preventDefault();const record={...form,id:editing==='new'?createId('re'):editing,date:new Date().toISOString().slice(0,10),authorId:user.id,author:user.name};if(editing==='new')addRecommendation(record);else updateRecommendation(editing,record);notify(editing==='new'?'Recommendation published':'Recommendation updated');setEditing(null)}
 const remove=r=>{if(window.confirm(`Delete "${r.title}"?`)){deleteRecommendation(r.id);notify('Recommendation deleted')}}
 return <><div className="dashboard-heading"><div><span>Daily guidance</span><h1>Recommendations</h1><p>Publish practical recommendations for farmers.</p></div><button className="btn btn-primary" onClick={()=>open(null)}><Plus size={17}/>New recommendation</button></div>
 {editing&&<form className="panel content-form" onSubmit={save}><h2>{editing==='new'?'Create recommendation':'Edit recommendation'}</h2><div className="form-grid"><label className="span-2">Title<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required/></label><label>Relevant crop<input value={form.crop} onChange={e=>setForm({...form,crop:e.target.value})}/></label><label>Category<input value={form.category} onChange={e=>setForm({...form,category:e.target.value})} required/></label><label className="span-2">Description<textarea rows="4" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} required/></label></div><div className="form-actions"><button type="button" className="btn btn-outline" onClick={()=>setEditing(null)}>Cancel</button><button className="btn btn-primary" type="submit">Save recommendation</button></div></form>}
 <div className="recommendation-grid admin-recs">{recommendations.map(r=><article className="recommendation-card" key={r.id}><span className="rec-category">{r.category}</span><h3>{r.title}</h3><p>{r.description}</p><small>{r.crop} · {r.date}</small><div className="content-actions"><button className="icon-btn" onClick={()=>open(r)}><Pencil/></button><button className="icon-btn danger" onClick={()=>remove(r)}><Trash2/></button></div></article>)}</div></>
}
