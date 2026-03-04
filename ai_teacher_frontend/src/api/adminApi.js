import api from './axios'

export const getSubjects = () =>
    api.get('/admin/subjects')

export const getTopics = (grade, subjectId) => {
    const params = {}
    if (grade) params.grade = grade
    if (subjectId) params.subject_id = subjectId
    return api.get('/admin/topics', { params })
}

export const createTopic = (data) =>
    api.post('/admin/topics', data)

export const updateTopic = (id, data) =>
    api.put(`/admin/topics/${id}`, data)

export const deleteTopic = (id) =>
    api.delete(`/admin/topics/${id}`)

export const getUsers = (grade) => {
    const params = {}
    if (grade) params.grade = grade
    return api.get('/admin/users', { params })
}
