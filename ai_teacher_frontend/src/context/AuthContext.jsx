import { createContext, useContext, useState, useEffect } from 'react'
import uz from '../i18n/uz.json'
import ru from '../i18n/ru.json'

const translations = { uz, ru }

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('user')
        return saved ? JSON.parse(saved) : null
    })
    const [token, setToken] = useState(() => localStorage.getItem('token'))
    const [lang, setLang] = useState(() => {
        const savedUser = localStorage.getItem('user')
        if (savedUser) {
            const u = JSON.parse(savedUser)
            return u.language || 'uz'
        }
        return 'uz'
    })

    const t = (key) => {
        return translations[lang]?.[key] || key
    }

    const login = (tokenValue, userData) => {
        localStorage.setItem('token', tokenValue)
        localStorage.setItem('user', JSON.stringify(userData))
        setToken(tokenValue)
        setUser(userData)
        setLang(userData.language || 'uz')
    }

    const logout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setToken(null)
        setUser(null)
    }

    const switchLang = (newLang) => {
        setLang(newLang)
        if (user) {
            const updated = { ...user, language: newLang }
            localStorage.setItem('user', JSON.stringify(updated))
            setUser(updated)
        }
    }

    return (
        <AuthContext.Provider value={{ user, token, lang, t, login, logout, switchLang }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
    return ctx
}
