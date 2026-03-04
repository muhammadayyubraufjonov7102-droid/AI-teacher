import api from './axios'

export const askQuestion = (question_text, language = null) =>
    api.post('/questions/ask', { question_text, language })

export const getHistory = () =>
    api.get('/questions/history')
