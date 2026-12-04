import { Outlet } from 'react-router-dom'
import Logo from '../../components/common/Logo'

export default function AuthLayout(){return <div className="auth-shell"><div className="auth-brand-panel"><Logo/><div><span>Grow with knowledge.</span><h2>Every field has a story. Share yours and learn from the community.</h2></div><p>AgroConnect is a frontend demonstration platform.</p></div><div className="auth-form-panel"><Outlet/></div></div>}
