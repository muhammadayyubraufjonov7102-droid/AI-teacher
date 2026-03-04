import { useAuth } from '../context/AuthContext'
import { FiCpu } from 'react-icons/fi'

function AnswerCard({ answer }) {
    const { t } = useAuth()

    if (!answer) return null

    return (
        <div className="answer-card glass-card">
            <div className="answer-card-header">
                <span className="answer-badge"><FiCpu /> {t('ai_answer')}</span>
            </div>
            <div className="answer-body">
                {answer}
            </div>
        </div>
    )
}

export default AnswerCard
