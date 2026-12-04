import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Eye } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function AdminReports(){
 const {reports,users,comments,updateReport,deleteReport,notify}=useApp();const [search,setSearch]=useState('');const [status,setStatus]=useState('All')
 const filtered=reports.filter(r=>`${r.title} ${r.crop} ${r.location}`.toLowerCase().includes(search.toLowerCase())&&(status==='All'||r.status===status))
 const remove=r=>{if(window.confirm(`Delete "${r.title}"?`)){deleteReport(r.id);notify('Report removed')}}
 return <><div className="dashboard-heading"><div><span>Report management</span><h1>Farmer reports</h1><p>Search, review and moderate crop reports.</p></div></div><div className="filter-bar admin-filter"><label className="search-field"><Search/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search reports"/></label><select value={status} onChange={e=>setStatus(e.target.value)}><option>All</option>{['Needs review','Assistance offered','Expert replied','Resolved'].map(v=><option key={v}>{v}</option>)}</select></div><div className="table-wrap"><table><thead><tr><th>Report</th><th>Farmer</th><th>Crop</th><th>Category</th><th>Comments</th><th>Status</th><th></th></tr></thead><tbody>{filtered.map(r=>{const u=users.find(x=>x.id===r.authorId);return <tr key={r.id}><td><strong>{r.title}</strong><small>{r.location} · {new Date(r.createdAt).toLocaleDateString()}</small></td><td>{u?.name}</td><td>{r.crop}</td><td>{r.category}</td><td>{comments.filter(c=>c.reportId===r.id).length}</td><td><select className="status-select" value={r.status} onChange={e=>{updateReport(r.id,{status:e.target.value});notify('Report status updated')}}>{['Needs review','Assistance offered','Expert replied','Resolved'].map(v=><option key={v}>{v}</option>)}</select></td><td><Link className="icon-btn" to={`/admin/reports/${r.id}`}><Eye/></Link><button className="icon-btn danger" onClick={()=>remove(r)}>×</button></td></tr>})}</tbody></table></div>{!filtered.length&&<div className="empty-state"><h3>No reports found</h3></div>}</>
}
