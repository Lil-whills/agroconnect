import { Link } from 'react-router-dom'
import { MapPin, MessageCircle, ThumbsUp, BadgeCheck } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function ReportCard({ report, base='/community' }) {
  const { users, comments } = useApp()
  const author = users.find((u)=>u.id===report.authorId)
  const count = comments.filter((c)=>c.reportId===report.id).length
  return <article className="report-card">
    <Link to={`${base}/${report.id}`} className="report-card-image">
      {report.images?.[0] ? <img src={report.images[0]} alt={report.title}/> : <div className="image-placeholder">Crop photo unavailable</div>}
    </Link>
    <div className="report-card-body">
      <div className="post-author">
        <img src={author?.avatar} alt="" onError={(e)=>{e.currentTarget.style.display='none'}}/>
        <div><strong>{author?.name || 'Farmer'}</strong><span><MapPin size={12}/>{report.location}</span></div>
      </div>
      <div className="report-tags"><span>{report.crop}</span><span>{report.category}</span></div>
      <Link to={`${base}/${report.id}`}><h3>{report.title}</h3></Link>
      <p className="report-excerpt">{report.description}</p>
      <div className="report-card-footer">
        <span><MessageCircle size={16}/>{count} comments</span>
        <span><ThumbsUp size={16}/>{report.helpful||0} helpful</span>
        {report.status==='Expert replied' && <span className="expert-mini"><BadgeCheck size={15}/> Expert response</span>}
      </div>
    </div>
  </article>
}
