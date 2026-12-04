import { useState } from 'react'
import { Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function NewsPage(){
 const {news,recommendations}=useApp(); const [search,setSearch]=useState('')
 const filtered=news.filter(a=>`${a.title} ${a.summary} ${a.category}`.toLowerCase().includes(search.toLowerCase()))
 const recommendationsFiltered=recommendations.filter(r=>`${r.title} ${r.description} ${r.crop}`.toLowerCase().includes(search.toLowerCase()))
 return <section className="page-section"><div className="container"><div className="page-heading"><div><span className="eyebrow">Agricultural knowledge</span><h1>News & daily recommendations</h1></div><label className="search-field news-search"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search topics"/></label></div>
 <h2 className="subsection-title">Daily recommendations</h2><div className="recommendation-grid">{recommendationsFiltered.map(item=><article className="recommendation-card" key={item.id}><span className="rec-category">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p><small>{item.crop} · {item.date}</small></article>)}</div>
 <h2 className="subsection-title">Latest agricultural news</h2><div className="news-grid">{filtered.map(a=><Link className="news-card" to={`/news/${a.id}`} key={a.id}><img src={a.cover} alt={a.title}/><div><span>{a.category}</span><h3>{a.title}</h3><p>{a.summary}</p><small>{a.date} · {a.readingTime} min read</small></div></Link>)}</div>
 </div></section>
}
