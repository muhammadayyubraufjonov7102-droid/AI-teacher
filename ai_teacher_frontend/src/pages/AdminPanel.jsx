import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { getSubjects, getTopics, createTopic, deleteTopic, getUsers } from '../api/adminApi'
import { FiPlus, FiTrash2 } from 'react-icons/fi'

function AdminPanel() {
    const { t } = useAuth()
    const [tab, setTab] = useState('topics')
    const [subjects, setSubjects] = useState([])
    const [topics, setTopics] = useState([])
    const [users, setUsers] = useState([])
    const [filterGrade, setFilterGrade] = useState('')
    const [newTopic, setNewTopic] = useState({ subject_id: '', grade: 5, title: '' })
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        loadSubjects()
    }, [])

    useEffect(() => {
        if (tab === 'topics') loadTopics()
        if (tab === 'users') loadUsers()
    }, [tab, filterGrade])

    const loadSubjects = async () => {
        try {
            const res = await getSubjects()
            setSubjects(res.data)
            if (res.data.length > 0) {
                setNewTopic((prev) => ({ ...prev, subject_id: res.data[0].id }))
            }
        } catch (err) { console.error(err) }
    }

    const loadTopics = async () => {
        try {
            const res = await getTopics(filterGrade || null)
            setTopics(res.data)
        } catch (err) { console.error(err) }
    }

    const loadUsers = async () => {
        try {
            const res = await getUsers(filterGrade || null)
            setUsers(res.data)
        } catch (err) { console.error(err) }
    }

    const handleCreateTopic = async () => {
        if (!newTopic.title.trim() || !newTopic.subject_id) return
        setLoading(true)
        try {
            await createTopic({
                subject_id: parseInt(newTopic.subject_id),
                grade: parseInt(newTopic.grade),
                title: newTopic.title,
            })
            setNewTopic({ ...newTopic, title: '' })
            loadTopics()
        } catch (err) { console.error(err) }
        setLoading(false)
    }

    const handleDeleteTopic = async (id) => {
        try {
            await deleteTopic(id)
            loadTopics()
        } catch (err) { console.error(err) }
    }

    const getSubjectName = (id) => subjects.find((s) => s.id === id)?.name || '—'

    return (
        <div className="page-wrapper fade-in">
            <div className="dashboard-header">
                <h1>⚙️ {t('admin_panel')}</h1>
            </div>

            {/* Tabs */}
            <div className="admin-tabs">
                <button className={`admin-tab ${tab === 'topics' ? 'active' : ''}`} onClick={() => setTab('topics')}>
                    📚 {t('topics')}
                </button>
                <button className={`admin-tab ${tab === 'users' ? 'active' : ''}`} onClick={() => setTab('users')}>
                    👥 {t('users')}
                </button>
            </div>

            {/* Grade filter */}
            <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600 }}>
                    {t('filter_by_grade')}:
                </span>
                <select
                    className="form-select"
                    style={{ width: '120px' }}
                    value={filterGrade}
                    onChange={(e) => setFilterGrade(e.target.value)}
                >
                    <option value="">{t('all')}</option>
                    {[5, 6, 7, 8, 9, 10, 11].map((g) => (
                        <option key={g} value={g}>{g}-{t('grade').toLowerCase()}</option>
                    ))}
                </select>
            </div>

            {/* Topics Tab */}
            {tab === 'topics' && (
                <div className="glass-card">
                    <div className="admin-form-row">
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label">{t('subject')}</label>
                            <select
                                className="form-select"
                                value={newTopic.subject_id}
                                onChange={(e) => setNewTopic({ ...newTopic, subject_id: e.target.value })}
                            >
                                {subjects.map((s) => (
                                    <option key={s.id} value={s.id}>{s.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label">{t('grade')}</label>
                            <select
                                className="form-select"
                                value={newTopic.grade}
                                onChange={(e) => setNewTopic({ ...newTopic, grade: e.target.value })}
                            >
                                {[5, 6, 7, 8, 9, 10, 11].map((g) => (
                                    <option key={g} value={g}>{g}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                            <label className="form-label">{t('title')}</label>
                            <input
                                className="form-input"
                                value={newTopic.title}
                                onChange={(e) => setNewTopic({ ...newTopic, title: e.target.value })}
                                placeholder={t('add_topic')}
                                onKeyDown={(e) => e.key === 'Enter' && handleCreateTopic()}
                            />
                        </div>
                        <button className="btn btn-primary btn-sm" onClick={handleCreateTopic} disabled={loading} style={{ alignSelf: 'end', marginBottom: '0' }}>
                            <FiPlus /> {t('save')}
                        </button>
                    </div>

                    <div className="admin-table-wrapper" style={{ marginTop: '16px' }}>
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>{t('subject')}</th>
                                    <th>{t('grade')}</th>
                                    <th>{t('title')}</th>
                                    <th>{t('actions')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {topics.map((topic) => (
                                    <tr key={topic.id}>
                                        <td>{topic.id}</td>
                                        <td>{getSubjectName(topic.subject_id)}</td>
                                        <td>{topic.grade}</td>
                                        <td>{topic.title}</td>
                                        <td>
                                            <button className="btn btn-danger btn-sm" onClick={() => handleDeleteTopic(topic.id)}>
                                                <FiTrash2 /> {t('delete')}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {topics.length === 0 && (
                                    <tr><td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>—</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Users Tab */}
            {tab === 'users' && (
                <div className="glass-card">
                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>{t('full_name')}</th>
                                    <th>{t('email')}</th>
                                    <th>Role</th>
                                    <th>{t('grade')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((u) => (
                                    <tr key={u.id}>
                                        <td>{u.id}</td>
                                        <td>{u.full_name}</td>
                                        <td>{u.email}</td>
                                        <td>
                                            <span style={{
                                                padding: '2px 10px',
                                                borderRadius: '12px',
                                                fontSize: '0.75rem',
                                                fontWeight: 700,
                                                background: u.role === 'admin' ? 'rgba(139, 92, 246, 0.15)' : 'rgba(59, 130, 246, 0.15)',
                                                color: u.role === 'admin' ? 'var(--accent-400)' : 'var(--primary-400)',
                                            }}>
                                                {u.role}
                                            </span>
                                        </td>
                                        <td>{u.grade}</td>
                                    </tr>
                                ))}
                                {users.length === 0 && (
                                    <tr><td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>—</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AdminPanel
