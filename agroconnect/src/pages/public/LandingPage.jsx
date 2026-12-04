import { ArrowRight, BadgeCheck, Camera, Sprout, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import ReportCard from '../../components/common/ReportCard'

export default function LandingPage(){
 const {reports,news,recommendations}=useApp()
 return <>
  <section className="hero-section"><div className="container hero-grid">
   <div className="hero-copy"><span className="eyebrow"><Sprout size={16}/>Built for Ghanaian farmers</span><h1>Healthy Crops. Stronger Farmers. Better Harvests.</h1><p>Connect with farmers, share crop challenges, learn from agricultural experts, and discover practical solutions to grow healthier crops.</p><div className="hero-actions"><Link className="btn btn-primary btn-lg" to="/register">Join the Community <ArrowRight size={18}/></Link><Link className="btn btn-outline btn-lg" to="/news">Explore Agricultural Insights</Link></div><div className="trust-row"><div><strong>1,240+</strong><span>Community farmers</span></div><div><strong>36</strong><span>Verified professionals</span></div><div><strong>18</strong><span>Regions reached</span></div></div></div>
   <div className="hero-visual"><img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85" alt="Farmer walking through a green field"/><div className="hero-float"><span className="float-icon"><BadgeCheck/></span><div><strong>Expert-supported</strong><small>Practical community guidance</small></div></div></div>
  </div></section>
  <section className="section"><div className="container"><div className="section-heading centered"><span>How it works</span><h2>Better answers begin with shared experience</h2></div><div className="steps-grid">
   <div className="step-card"><span className="step-icon"><Camera/></span><b>01</b><h3>Share your challenge</h3><p>Upload crop photos and describe what you are observing in your field.</p></div>
   <div className="step-card"><span className="step-icon"><Users/></span><b>02</b><h3>Connect with farmers</h3><p>Exchange practical observations with farmers facing similar conditions.</p></div>
   <div className="step-card"><span className="step-icon"><BadgeCheck/></span><b>03</b><h3>Get expert guidance</h3><p>Learn from verified professionals and find your next responsible step.</p></div>
  </div></div></section>
  <section className="section muted-section"><div className="container"><div className="section-heading row-heading"><div><span>Community reports</span><h2>Recent crop challenges</h2></div><Link to="/community">View community <ArrowRight size={17}/></Link></div><div className="report-grid">{reports.slice(0,3).map(r=><ReportCard key={r.id} report={r}/>)}</div></div></section>
  <section className="section"><div className="container"><div className="section-heading row-heading"><div><span>Expert recommendations</span><h2>Advice for the week ahead</h2></div><Link to="/community">Explore all <ArrowRight size={17}/></Link></div><div className="recommendation-grid">{recommendations.slice(0,3).map(item=><article className="recommendation-card" key={item.id}><span className="rec-category">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p><small>{item.crop} · {item.author}</small></article>)}</div></div></section>
  <section className="section muted-section"><div className="container"><div className="section-heading row-heading"><div><span>Knowledge hub</span><h2>Latest agricultural news</h2></div><Link to="/news">Read all news <ArrowRight size={17}/></Link></div><div className="news-grid">{news.slice(0,3).map(a=><Link className="news-card" to={`/news/${a.id}`} key={a.id}><img src={a.cover} alt={a.title}/><div><span>{a.category}</span><h3>{a.title}</h3><p>{a.summary}</p><small>{a.date} · {a.readingTime} min read</small></div></Link>)}</div></div></section>
 </>
}
