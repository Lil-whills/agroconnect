/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'
import { usersSeed } from '../data/users'
import { reportsSeed } from '../data/reports'
import { commentsSeed } from '../data/comments'
import { newsSeed } from '../data/news'
import { recommendationsSeed } from '../data/recommendations'
import { storage, createId } from '../utils/storage'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const saved = storage.get('users', null)
    if (!saved) storage.set('users', usersSeed)
    return saved || usersSeed
  })
  const [reports, setReports] = useState(() => storage.get('reports', null) || (storage.set('reports', reportsSeed), reportsSeed))
  const [comments, setComments] = useState(() => storage.get('comments', null) || (storage.set('comments', commentsSeed), commentsSeed))
  const [news, setNews] = useState(() => storage.get('news', null) || (storage.set('news', newsSeed), newsSeed))
  const [recommendations, setRecommendations] = useState(() => storage.get('recommendations', null) || (storage.set('recommendations', recommendationsSeed), recommendationsSeed))
  const [reactions, setReactions] = useState(() => storage.get('reactions', {}))
  const [toast, setToast] = useState('')

  const persist = (key, value, setter) => { storage.set(key, value); setter(value) }
  const notify = (message) => { setToast(message); window.clearTimeout(window.__agroToast); window.__agroToast = window.setTimeout(() => setToast(''), 3200) }

  const addUser = (user) => persist('users', [...users, user], setUsers)
  const updateUserRecord = (id, updates) => persist('users', users.map((u) => u.id === id ? { ...u, ...updates } : u), setUsers)
  const addReport = (report) => { const next = [...reports, report]; persist('reports', next, setReports); return report }
  const updateReport = (id, updates) => persist('reports', reports.map((r) => r.id === id ? { ...r, ...updates } : r), setReports)
  const deleteReport = (id) => persist('reports', reports.filter((r) => r.id !== id), setReports)
  const addComment = (reportId, text, author, expert=false, parentId=null) => {
    const comment = { id:createId('c'), authorId:author.id, text, expert, helpful:0, createdAt:new Date().toISOString() }
    let next
    if (parentId) next = comments.map((c) => c.id === parentId ? { ...c, replies:[...(c.replies || []), comment] } : c)
    else next = [...comments, { ...comment, reportId, replies:[] }]
    persist('comments', next, setComments)
  }
  const deleteComment = (commentId) => persist('comments', comments.filter((c) => c.id !== commentId).map((c) => ({...c,replies:(c.replies || []).filter((r) => r.id !== commentId)})), setComments)
  const toggleHelpful = (targetId) => { const next={...reactions,[targetId]:!reactions[targetId]}; persist('reactions', next, setReactions); return next[targetId] }
  const addNews = (article) => persist('news',[article,...news],setNews)
  const updateNews = (id, updates) => persist('news',news.map((a)=>a.id===id?{...a,...updates}:a),setNews)
  const deleteNews = (id) => persist('news',news.filter((a)=>a.id!==id),setNews)
  const addRecommendation = (item) => persist('recommendations',[item,...recommendations],setRecommendations)
  const updateRecommendation = (id, updates) => persist('recommendations',recommendations.map((r)=>r.id===id?{...r,...updates}:r),setRecommendations)
  const deleteRecommendation = (id) => persist('recommendations',recommendations.filter((r)=>r.id!==id),setRecommendations)
  const resetData = () => {
    persist('users', usersSeed, setUsers); persist('reports',reportsSeed,setReports); persist('comments',commentsSeed,setComments)
    persist('news',newsSeed,setNews); persist('recommendations',recommendationsSeed,setRecommendations); persist('reactions',{},setReactions)
    storage.remove('session')
  }

  return <AppContext.Provider value={{users,reports,comments,news,recommendations,reactions,toast,notify,addUser,updateUserRecord,addReport,updateReport,deleteReport,addComment,deleteComment,toggleHelpful,addNews,updateNews,deleteNews,addRecommendation,updateRecommendation,deleteRecommendation,resetData,createId}}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)
