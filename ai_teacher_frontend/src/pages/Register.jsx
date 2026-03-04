import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { registerUser, loginUser } from '../api/authApi'
import { FiUserPlus } from 'react-icons/fi'

function Register() {
    const { t, login } = useAuth()
    const navigate = useNavigate()
    const [form, setForm] = useState({
        full_name: '',
        email: '',
        password: '',
        grade: 5,
        language: 'uz',
    })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            await registerUser({ ...form, grade: parseInt(form.grade) })
            // Auto-login after registration
            const res = await loginUser(form.email, form.password)
            login(res.data.access_token, res.data.user)
            navigate('/dashboard')
        } catch (err) {
            setError(err.response?.data?.detail || t('error_register'))
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card glass-card fade-in">
                <div className="auth-header">
                    <h1>🎓 {t('register_title')}</h1>
                    <p>{t('register_desc')}</p>
                </div>

                {error && <div className="auth-error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="reg-name">{t('full_name')}</label>
                        <input
                            id="reg-name"
                            className="form-input"
                            name="full_name"
                            value={form.full_name}
                            onChange={handleChange}
                            placeholder="Abdullayev Ali"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="reg-email">{t('email')}</label>
                        <input
                            id="reg-email"
                            className="form-input"
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="ali@mail.uz"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="reg-password">{t('password')}</label>
                        <input
                            id="reg-password"
                            className="form-input"
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="••••••"
                            required
                            minLength={6}
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="reg-grade">{t('grade')}</label>
                            <select
                                id="reg-grade"
                                className="form-select"
                                name="grade"
                                value={form.grade}
                                onChange={handleChange}
                            >
                                {[5, 6, 7, 8, 9, 10, 11].map((g) => (
                                    <option key={g} value={g}>{g}-{t('grade').toLowerCase()}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="reg-lang">{t('language')}</label>
                            <select
                                id="reg-lang"
                                className="form-select"
                                name="language"
                                value={form.language}
                                onChange={handleChange}
                            >
                                <option value="uz">O'zbek</option>
                                <option value="ru">Русский</option>
                            </select>
                        </div>
                    </div>

                    <button id="register-submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                        {loading ? <span className="spinner" /> : <><FiUserPlus /> {t('register')}</>}
                    </button>
                </form>

                <div className="auth-footer">
                    {t('have_account')} <Link to="/login">{t('login')}</Link>
                </div>
            </div>
        </div>
    )
}

export default Register
