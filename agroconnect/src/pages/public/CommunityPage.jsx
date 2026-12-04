import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import ReportCard from '../../components/common/ReportCard'

export default function CommunityPage(){
 const {reports}=useApp()
 const [search,setSearch]=useState(''); const [crop,setCrop]=useState('All'); const [category,setCategory]=useState('All'); const [location,setLocation]=useState('All'); const [sort,setSort]=useState('newest')
 const crops=[...new Set(reports.map(r=>r.crop))]; const cats=[...new Set(reports.map(r=>r.category))]; const locs=[...new Set(reports.map(r=>r.location))]
 const filtered=useMemo(()=>reports.filter(r=>(crop==='All'||r.crop===crop)&&(category==='All'||r.category===category)&&(location==='All'||r.location===location)&&(`${r.title} ${r.description} ${r.crop}`.toLowerCase().includes(search.toLowerCase()))).sort((a,b)=>sort==='newest'?new Date(b.createdAt)-new Date(a.createdAt):b.helpful-a.helpful),[reports,search,crop,category,location,sort])
 return <section className="page-section"><div className="container"><div className="page-heading"><div><span className="eyebrow">Farmer community</span><h1>Community reports</h1><p>Explore field experiences and offer useful observations.</p></div></div>
 <div className="filter-bar"><label className="search-field"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search reports"/></label><select value={crop} onChange={e=>setCrop(e.target.value)}><option>All</option>{crops.map(v=><option key={v}>{v}</option>)}</select><select value={category} onChange={e=>setCategory(e.target.value)}><option>All</option>{cats.map(v=><option key={v}>{v}</option>)}</select><select value={location} onChange={e=>setLocation(e.target.value)}><option>All</option>{locs.map(v=><option key={v}>{v}</option>)}</select><select value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">Newest</option><option value="discussed">Most discussed</option></select></div>
 {filtered.length?<div className="report-grid">{filtered.map(r=><ReportCard key={r.id} report={r}/>)}</div>:<div className="empty-state"><SlidersHorizontal/><h3>No reports found</h3><p>Try removing one or more filters.</p></div>}
 </div></section>
}
