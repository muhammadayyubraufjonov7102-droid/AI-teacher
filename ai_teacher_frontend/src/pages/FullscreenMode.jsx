import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { askQuestion } from '../api/questionApi'
import { FiSend, FiArrowLeft } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'

function FullscreenMode() {
    const { t } = useAuth()
    const navigate = useNavigate()
    const [question, setQuestion] = useState('')
    const [answer, setAnswer] = useState(null)
    const [loading, setLoading] = useState(false)

    const handleAsk = async () => {
        if (!question.trim() || loading) return
        setLoading(true)
        setAnswer(null)
        try {
            const res = await askQuestion(question)
            setAnswer(res.data.ai_answer)
        } catch (err) {
            setAnswer('Xatolik yuz berdi')
        } finally {
            setLoading(false)
        }
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleAsk()
        }
    }

    return (
        <div className="fullscreen-mode">
            <button
                className="btn btn-secondary btn-sm"
                onClick={() => navigate('/dashboard')}
                style={{ position: 'absolute', top: '24px', left: '24px' }}
            >
                <FiArrowLeft /> {t('dashboard')}
            </button>

            <h1>{t('fullscreen_title')} 🎓</h1>

            {!answer ? (
                <>
                    <textarea
                        className="form-textarea"
                        placeholder={t('your_question')}
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={loading}
                        autoFocus
                    />
                    <div style={{ marginTop: '24px' }}>
                        <button className="btn btn-primary" onClick={handleAsk} disabled={loading || !question.trim()}>
                            {loading ? (
                                <><span className="spinner" /> {t('asking')}</>
                            ) : (
                                <><FiSend /> {t('send')}</>
                            )}
                        </button>
                    </div>
                </>
            ) : (
                <>
                    <div className="glass-card" style={{ maxWidth: '800px', width: '100%', textAlign: 'left' }}>
                        <div className="answer-body" style={{ fontSize: '1.25rem' }}>
                            {answer}
                        </div>
                    </div>
                    <div style={{ marginTop: '24px' }}>
                        <button className="btn btn-primary" onClick={() => { setAnswer(null); setQuestion('') }}>
                            🔄 {t('ask_question')}
                        </button>
                    </div>
                </>
            )}
        </div>
    )
}

export default FullscreenMode
