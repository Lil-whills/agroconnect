import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, MapPin, ThumbsUp, BadgeCheck, Trash2, Pencil } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useAuth } from '../../context/AuthContext'

export default function ReportDetail(){
 const {id}=useParams();const navigate=useNavigate();const {user}=useAuth();const {reports,users,comments,addComment,deleteComment,deleteReport,toggleHelpful,reactions,notify}=useApp()
 const report=reports.find(r=>r.id===id);const [text,setText]=useState('');const [replyTo,setReplyTo]=useState(null)
 if(!report)return <div className="empty-state"><h2>Report not found</h2><button className="btn btn-primary" onClick={()=>navigate(-1)}>Go back</button></div>
 const author=users.find(u=>u.id===report.authorId);const reportComments=comments.filter(c=>c.reportId===id)
 const submit=e=>{e.preventDefault();if(!text.trim())return;addComment(id,text.trim(),user,user.role==='admin',replyTo);setText('');setReplyTo(null);notify('Comment posted')}
 const remove=()=>{if(window.confirm('Delete this report? This cannot be undone.')){deleteReport(id);notify('Report deleted');navigate(user.role==='admin'?'/admin/reports':'/farmer/my-reports')}}
 const base=user.role==='admin'?'/admin/reports':'/farmer/reports'
 return <div className="report-detail-layout"><div className="report-detail-main">
  <Link className="back-link" to={user.role==='admin'?'/admin/reports':'/farmer/community'}><ArrowLeft size={16}/>Back</Link>
  <div className="detail-head"><div><div className="report-tags"><span>{report.crop}</span><span>{report.category}</span></div><h1>{report.title}</h1><div className="detail-author"><img src={author?.avatar} alt=""/><div><strong>{author?.name}</strong><span><MapPin size={13}/>{report.location} · {new Date(report.createdAt).toLocaleDateString()}</span></div></div></div>{(user.id===report.authorId||user.role==='admin')&&<div className="detail-actions">{user.id===report.authorId&&<Link className="icon-btn" to={`${base}/${id}/edit`}><Pencil/></Link>}<button className="icon-btn danger" onClick={remove}><Trash2/></button></div>}</div>
  <div className="detail-gallery">{report.images?.map((image,i)=><img key={i} src={image} alt={`${report.title} ${i+1}`}/>)}</div><div className="detail-description"><h2>Problem description</h2><p>{report.description}</p></div>
  <section className="comments-section"><div className="comments-heading"><h2>Community responses <span>{reportComments.reduce((n,c)=>n+1+(c.replies?.length||0),0)}</span></h2><button className={reactions[`report-${id}`]?'helpful-active':''} onClick={()=>toggleHelpful(`report-${id}`)}><ThumbsUp size={16}/> Helpful</button></div>
  {reportComments.map(comment=>{const ca=users.find(u=>u.id===comment.authorId);return <article className={comment.expert?'comment expert-comment':'comment'} key={comment.id}><img src={ca?.avatar} alt=""/><div className="comment-body"><div className="comment-meta"><strong>{ca?.name}</strong>{comment.expert&&<span className="verified"><BadgeCheck size={14}/>Verified Professional</span>}<small>{new Date(comment.createdAt).toLocaleDateString()}</small></div><p>{comment.text}</p><div className="comment-actions"><button onClick={()=>toggleHelpful(comment.id)} className={reactions[comment.id]?'active':''}><ThumbsUp size={14}/>Helpful</button><button onClick={()=>setReplyTo(comment.id)}>Reply</button>{(user.id===comment.authorId||user.role==='admin')&&<button onClick={()=>{if(window.confirm('Remove this comment?')){deleteComment(comment.id);notify('Comment removed')}}}>Remove</button>}</div>{comment.replies?.map(reply=>{const ra=users.find(u=>u.id===reply.authorId);return <div className="reply" key={reply.id}><img src={ra?.avatar} alt=""/><div><div className="comment-meta"><strong>{ra?.name}</strong>{reply.expert&&<span className="verified"><BadgeCheck size={14}/>Verified Professional</span>}</div><p>{reply.text}</p></div></div>})}</div></article>})}
  <form className="comment-form" onSubmit={submit}><img src={user.avatar} alt=""/><div>{replyTo&&<button type="button" className="replying" onClick={()=>setReplyTo(null)}>Replying to comment · Cancel</button>}<textarea value={text} onChange={e=>setText(e.target.value)} placeholder={replyTo?'Write a reply...':'Share a helpful response...'} rows="3"/><button className="btn btn-primary" type="submit">Post response</button></div></form>
  </section>
 </div></div>
}
