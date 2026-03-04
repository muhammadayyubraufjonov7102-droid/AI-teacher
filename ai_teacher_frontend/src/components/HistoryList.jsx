import { useAuth } from '../context/AuthContext'
import { FiClock } from 'react-icons/fi'

function HistoryList({ items, onSelect }) {
    const { t } = useAuth()

    if (!items || items.length === 0) {
        return (
            <div className="glass-card history-section">
                <h2><FiClock /> {t('history')}</h2>
                <div className="history-empty">
                    <p>📭 {t('no_history')}</p>
                </div>
            </div>
        )
    }

    const formatDate = (dateStr) => {
        const d = new Date(dateStr)
        return d.toLocaleDateString('uz-UZ', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        })
    }

    return (
        <div className="glass-card history-section">
            <h2><FiClock /> {t('history')}</h2>
            <div className="history-list">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="history-item"
                        onClick={() => onSelect && onSelect(item)}
                    >
                        <div className="history-item-question">{item.question_text}</div>
                        <div className="history-item-date">{formatDate(item.created_at)}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default HistoryList
