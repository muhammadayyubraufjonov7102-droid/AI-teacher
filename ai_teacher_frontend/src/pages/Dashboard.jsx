import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { askQuestion, getHistory } from '../api/questionApi'
import QuestionBox from '../components/QuestionBox'
import AnswerCard from '../components/AnswerCard'
import HistoryList from '../components/HistoryList'

function Dashboard() {
    const { user, t } = useAuth()
    const [answer, setAnswer] = useState(null)
    const [history, setHistory] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        loadHistory()
    }, [])

    const loadHistory = async () => {
        try {
            const res = await getHistory()
            setHistory(res.data)
        } catch (err) {
            console.error('History load error:', err)
        }
    }

    const handleAsk = async (text) => {
        setLoading(true)
        setAnswer(null)
        try {
            const res = await askQuestion(text)
            setAnswer(res.data.ai_answer)
            loadHistory()
        } catch (err) {
            setAnswer(err.response?.data?.detail || 'Xatolik yuz berdi')
        } finally {
            setLoading(false)
        }
    }

    const handleHistorySelect = (item) => {
        setAnswer(item.ai_answer)
    }

    return (
        <div className="page-wrapper fade-in">
            <div className="dashboard-header">
                <h1>👋 {t('welcome')}, {user?.full_name}!</h1>
                <p>{t('welcome_desc')} • {user?.grade}-{t('grade').toLowerCase()} • {user?.language === 'uz' ? "O'zbek" : 'Русский'}</p>
            </div>

            <div className="dashboard-grid">
                <div>
                    <QuestionBox onAsk={handleAsk} loading={loading} />
                    <AnswerCard answer={answer} />
                </div>
                <div>
                    <HistoryList items={history} onSelect={handleHistorySelect} />
                </div>
            </div>
        </div>
    )
}

export default Dashboard
