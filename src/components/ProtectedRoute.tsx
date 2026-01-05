import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useBackend } from '../context/BackendContext'
import { ReactNode } from 'react'

interface ProtectedRouteProps {
  children: ReactNode
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated } = useAuth()
  const { backend } = useBackend()

  if (!isAuthenticated) {
    return <Navigate to={`/${backend}/login`} replace />
  }

  return <>{children}</>
}

export default ProtectedRoute
