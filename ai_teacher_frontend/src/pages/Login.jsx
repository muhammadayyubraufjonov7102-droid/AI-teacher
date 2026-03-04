import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { loginUser } from '../api/authApi'
import { FiLogIn } from 'react-icons/fi'

function Login() {
    const { t, login } = useAuth()
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            const res = await loginUser(email, password)
            login(res.data.access_token, res.data.user)
            navigate('/dashboard')
        } catch (err) {
            setError(err.response?.data?.detail || t('error_login'))
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card glass-card fade-in">
                <div className="auth-header">
                    <h1>🎓 {t('login_title')}</h1>
                    <p>{t('login_desc')}</p>
                </div>

                {error && <div className="auth-error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="login-email">{t('email')}</label>
                        <input
                            id="login-email"
                            className="form-input"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="student@mail.uz"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="login-password">{t('password')}</label>
                        <input
                            id="login-password"
                            className="form-input"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••"
                            required
                        />
                    </div>

                    <button id="login-submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                        {loading ? <span className="spinner" /> : <><FiLogIn /> {t('login')}</>}
                    </button>
                </form>

                <div className="auth-footer">
                    {t('no_account')} <Link to="/register">{t('register')}</Link>
                </div>
            </div>
        </div>
    )
}

export default Login
