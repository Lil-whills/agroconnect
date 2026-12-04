import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useApp } from '../../context/AppContext'
import ReportCard from '../../components/common/ReportCard'

export default function MyReports(){
 const {user}=useAuth();const {reports,comments}=useApp();const [filter,setFilter]=useState('All')
 let mine=reports.filter(r=>r.authorId===user.id)
 if(filter==='Comments')mine=mine.filter(r=>comments.some(c=>c.reportId===r.id))
 if(filter==='Expert')mine=mine.filter(r=>comments.some(c=>c.reportId===r.id&&c.expert))
 if(filter==='Recent')mine=[...mine].sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt)).slice(0,5)
 return <><div className="dashboard-heading"><div><span>My reports</span><h1>Your crop reports</h1><p>Review and manage reports you have submitted.</p></div><Link className="btn btn-primary" to="/farmer/reports/new">New report</Link></div><div className="tabs">{['All','Recent','Comments','Expert'].map(v=><button className={filter===v?'active':''} onClick={()=>setFilter(v)} key={v}>{v}</button>)}</div>{mine.length?<div className="report-grid">{mine.map(r=><ReportCard key={r.id} report={r} base="/farmer/reports"/>)}</div>:<div className="empty-state"><h3>No reports in this view</h3><p>Submit a report or choose another filter.</p></div>}</>
}
