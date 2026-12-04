import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import { AppProvider } from './context/AppContext'
import { AuthProvider } from './context/AuthContext'
import { usersSeed } from './data/users'
import PublicLayout from './components/layout/PublicLayout'
import DashboardLayout from './components/layout/DashboardLayout'
import ProtectedRoute from './components/layout/ProtectedRoute'
import AuthLayout from './pages/auth/AuthLayout'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import LandingPage from './pages/public/LandingPage'
import CommunityPage from './pages/public/CommunityPage'
import NewsPage from './pages/public/NewsPage'
import ArticlePage from './pages/public/ArticlePage'
import AboutPage from './pages/public/AboutPage'
import FarmerDashboard from './pages/farmer/FarmerDashboard'
import CommunityFeed from './pages/farmer/CommunityFeed'
import ReportForm from './pages/farmer/ReportForm'
import MyReports from './pages/farmer/MyReports'
import FarmerNews from './pages/farmer/FarmerNews'
import FarmerProfile from './pages/farmer/FarmerProfile'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminReports from './pages/admin/AdminReports'
import AdminNews from './pages/admin/AdminNews'
import AdminRecommendations from './pages/admin/AdminRecommendations'
import AdminCommunity from './pages/admin/AdminCommunity'
import AdminProfile from './pages/admin/AdminProfile'
import ReportDetail from './pages/shared/ReportDetail'
import NotFound from './pages/NotFound'
import Toast from './components/common/Toast'

export default function App() {
  return <AppProvider><AuthProvider users={usersSeed}>
    <BrowserRouter><Toast/><Routes>
      <Route element={<PublicLayout/>}>
        <Route index element={<LandingPage/>}/>
        <Route path="about" element={<AboutPage/>}/>
        <Route path="community" element={<CommunityPage/>}/>
        <Route path="community/:id" element={<ProtectedRoute/>}><Route index element={<ReportDetail/>}/></Route>
        <Route path="news" element={<NewsPage/>}/>
        <Route path="news/:id" element={<ArticlePage/>}/>
        <Route element={<AuthLayout/>}>
          <Route path="login" element={<LoginPage/>}/>
          <Route path="register" element={<RegisterPage/>}/>
        </Route>
      </Route>
      <Route element={<ProtectedRoute role="farmer"/>}>
        <Route element={<DashboardLayout role="farmer"/>}>
          <Route path="farmer/dashboard" element={<FarmerDashboard/>}/>
          <Route path="farmer/community" element={<CommunityFeed/>}/>
          <Route path="farmer/reports/new" element={<ReportForm/>}/>
          <Route path="farmer/reports/:id" element={<ReportDetail/>}/>
          <Route path="farmer/reports/:id/edit" element={<ReportForm/>}/>
          <Route path="farmer/my-reports" element={<MyReports/>}/>
          <Route path="farmer/news" element={<FarmerNews/>}/>
          <Route path="farmer/profile" element={<FarmerProfile/>}/>
        </Route>
      </Route>
      <Route element={<ProtectedRoute role="admin"/>}>
        <Route element={<DashboardLayout role="admin"/>}>
          <Route path="admin/dashboard" element={<AdminDashboard/>}/>
          <Route path="admin/reports" element={<AdminReports/>}/>
          <Route path="admin/reports/:id" element={<ReportDetail/>}/>
          <Route path="admin/news" element={<AdminNews/>}/>
          <Route path="admin/recommendations" element={<AdminRecommendations/>}/>
          <Route path="admin/community" element={<AdminCommunity/>}/>
          <Route path="admin/profile" element={<AdminProfile/>}/>
        </Route>
      </Route>
      <Route path="*" element={<NotFound/>}/>
    </Routes></BrowserRouter>
  </AuthProvider></AppProvider>
}