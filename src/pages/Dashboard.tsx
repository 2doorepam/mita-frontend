import { useNavigate } from 'react-router-dom'
import { useBackend } from '../context/BackendContext'
import { useAuth } from '../context/AuthContext'

function Dashboard() {
  const { backend, config } = useBackend()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate(`/${backend}/login`)
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem'
        }}>
          <h2 style={{ margin: 0 }}>Dashboard</h2>
          <button
            onClick={handleLogout}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '0.9rem'
            }}
          >
            Logout
          </button>
        </div>
        
        <div style={{
          backgroundColor: '#e3f2fd',
          padding: '1rem',
          borderRadius: '4px',
          marginBottom: '1.5rem'
        }}>
          <strong>Current Backend:</strong> {config.name}<br />
          <small style={{ color: '#666' }}>{config.baseUrl}</small>
        </div>

        <div style={{
          backgroundColor: '#f5f5f5',
          padding: '1.5rem',
          borderRadius: '4px'
        }}>
          <h3 style={{ marginTop: 0, marginBottom: '1rem' }}>User Information</h3>
          {user ? (
            <div>
              <p style={{ margin: '0.5rem 0' }}>
                <strong>User ID:</strong> {user.id}
              </p>
              <p style={{ margin: '0.5rem 0' }}>
                <strong>Username:</strong> {user.username}
              </p>
            </div>
          ) : (
            <p style={{ color: '#666' }}>No user information available</p>
          )}
        </div>

        <div style={{
          marginTop: '1.5rem',
          padding: '1rem',
          backgroundColor: '#e8f5e9',
          borderRadius: '4px',
          textAlign: 'center'
        }}>
          <p style={{ margin: 0, color: '#2e7d32' }}>
            You are successfully authenticated!
          </p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
