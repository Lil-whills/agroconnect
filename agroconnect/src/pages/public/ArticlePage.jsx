import { ArrowLeft, CalendarDays } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function ArticlePage(){
 const {id}=useParams(); const {news}=useApp(); const article=news.find(a=>a.id===id)
 if(!article) return <div className="page-section container"><div className="empty-state"><h2>Article not found</h2><Link className="btn btn-primary" to="/news">Back to news</Link></div></div>
 return <article className="article-page"><div className="container article-container"><Link className="back-link" to="/news"><ArrowLeft size={16}/> Back to news</Link><span className="eyebrow">{article.category}</span><h1>{article.title}</h1><div className="article-meta"><span>{article.author}</span><span><CalendarDays size={15}/>{article.date}</span><span>{article.readingTime} min read</span></div><img className="article-cover" src={article.cover} alt={article.title}/><p className="article-lead">{article.summary}</p><div className="article-body"><p>{article.content}</p></div></div></article>
}
