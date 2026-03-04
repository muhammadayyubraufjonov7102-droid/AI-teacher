import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { FiSend, FiMic } from 'react-icons/fi'

function QuestionBox({ onAsk, loading }) {
    const { t } = useAuth()
    const [text, setText] = useState('')

    const handleSubmit = () => {
        if (!text.trim() || loading) return
        onAsk(text.trim())
        setText('')
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSubmit()
        }
    }

    return (
        <div className="glass-card">
            <div className="question-box-header">
                <h2>💬 {t('ask_question')}</h2>
            </div>
            <textarea
                id="question-input"
                className="form-textarea"
                placeholder={t('your_question')}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
            />
            <div className="question-actions">
                <button className="btn btn-secondary btn-icon" title={t('mic')} type="button">
                    <FiMic />
                </button>
                <button
                    id="submit-question"
                    className="btn btn-primary"
                    onClick={handleSubmit}
                    disabled={loading || !text.trim()}
                >
                    {loading ? (
                        <><span className="spinner" /> {t('asking')}</>
                    ) : (
                        <><FiSend /> {t('send')}</>
                    )}
                </button>
            </div>
        </div>
    )
}

export default QuestionBox
