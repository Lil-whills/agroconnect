import { Trash2, MessageCircle } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function AdminCommunity(){
 const {comments,users,reports,deleteComment,notify}=useApp()
 const remove=(id)=>{if(window.confirm('Remove this comment and its replies?')){deleteComment(id);notify('Comment removed')}}
 return <><div className="dashboard-heading"><div><span>Community moderation</span><h1>Comments and replies</h1><p>Review and remove inappropriate community activity.</p></div></div><div className="moderation-list">{comments.map(c=>{const author=users.find(u=>u.id===c.authorId);const report=reports.find(r=>r.id===c.reportId);return <article key={c.id}><span className="activity-icon"><MessageCircle/></span><div><div className="comment-meta"><strong>{author?.name}</strong>{c.expert&&<span className="verified">Verified Professional</span>}<small>{report?.title}</small></div><p>{c.text}</p>{c.replies?.map(r=><div className="moderation-reply" key={r.id}><strong>{users.find(u=>u.id===r.authorId)?.name}</strong><p>{r.text}</p><button onClick={()=>remove(r.id)}><Trash2/>Remove reply</button></div>)}</div><button className="icon-btn danger" onClick={()=>remove(c.id)}><Trash2/></button></article>})}</div></>
}
