import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FiBookOpen, FiHome, FiMonitor, FiSettings, FiLogOut } from 'react-icons/fi'

function Navbar() {
    const { user, lang, t, logout, switchLang } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    const isActive = (path) => location.pathname === path ? 'active' : ''

    return (
        <nav className="navbar">
            <div className="navbar-brand" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
                <span className="navbar-brand-icon">🎓</span>
                {t('app_name')}
            </div>

            <div className="navbar-links">
                <span className={`navbar-link ${isActive('/dashboard')}`} onClick={() => navigate('/dashboard')}>
                    <FiHome /> {t('dashboard')}
                </span>
                <span className={`navbar-link ${isActive('/fullscreen')}`} onClick={() => navigate('/fullscreen')}>
                    <FiMonitor /> {t('fullscreen')}
                </span>
                {user?.role === 'admin' && (
                    <span className={`navbar-link ${isActive('/admin')}`} onClick={() => navigate('/admin')}>
                        <FiSettings /> {t('admin_panel')}
                    </span>
                )}
            </div>

            <div className="navbar-actions">
                <div className="lang-toggle">
                    <button className={lang === 'uz' ? 'active' : ''} onClick={() => switchLang('uz')}>UZ</button>
                    <button className={lang === 'ru' ? 'active' : ''} onClick={() => switchLang('ru')}>RU</button>
                </div>
                <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                    <FiLogOut /> {t('logout')}
                </button>
            </div>
        </nav>
    )
}

export default Navbar
