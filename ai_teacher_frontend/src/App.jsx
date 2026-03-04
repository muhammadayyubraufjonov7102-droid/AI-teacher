import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import AdminPanel from './pages/AdminPanel'
import FullscreenMode from './pages/FullscreenMode'

function App() {
    const { user } = useAuth()

    return (
        <div className="app-container">
            {user && <Navbar />}
            <Routes>
                {/* Public */}
                <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
                <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />

                {/* Student */}
                <Route path="/dashboard" element={
                    <ProtectedRoute><Dashboard /></ProtectedRoute>
                } />

                {/* Fullscreen */}
                <Route path="/fullscreen" element={
                    <ProtectedRoute><FullscreenMode /></ProtectedRoute>
                } />

                {/* Admin */}
                <Route path="/admin" element={
                    <ProtectedRoute requiredRole="admin"><AdminPanel /></ProtectedRoute>
                } />

                {/* Default redirect */}
                <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
            </Routes>
        </div>
    )
}

export default App
