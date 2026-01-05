import { Routes, Route, Navigate } from 'react-router-dom'
import { BackendProvider } from './context/BackendContext'
import { AuthProvider } from './context/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import BackendSwitcher from './components/BackendSwitcher'
import ProtectedRoute from './components/ProtectedRoute'

function BackendRoutes() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />
      <Route path="dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="login" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <div style={{ minHeight: '100vh' }}>
        <header style={{
          backgroundColor: '#1976d2',
          color: 'white',
          padding: '1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h1 style={{ fontSize: '1.5rem' }}>MITA - Mini Issue Tracker</h1>
          <BackendSwitcher />
        </header>
        
        <main style={{ padding: '2rem' }}>
          <Routes>
            {/* Redirect root to /java by default */}
            <Route path="/" element={<Navigate to="/java/login" replace />} />
            
            {/* Backend-specific routes */}
            <Route path="/java/*" element={
              <BackendProvider backend="java">
                <BackendRoutes />
              </BackendProvider>
            } />
            
            <Route path="/dotnet/*" element={
              <BackendProvider backend="dotnet">
                <BackendRoutes />
              </BackendProvider>
            } />
            
            <Route path="/php/*" element={
              <BackendProvider backend="php">
                <BackendRoutes />
              </BackendProvider>
            } />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  )
}

export default App
