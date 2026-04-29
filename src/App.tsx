import { useState } from 'react'
import './App.css'
import Typography from '@mui/material/Typography'
import LoginPage from './LoginPage.tsx'

function App() {
  const [email, setEmail] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleLogin = (submittedEmail: string) => {
    setEmail(submittedEmail)
    setIsLoggedIn(true)
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', padding: '24px' }}>
      {isLoggedIn ? (
        <div style={{ maxWidth: 420, margin: '0 auto', padding: 24 }}>
          <Typography variant="h4" gutterBottom>
            Welcome, {email}!
          </Typography>
          <Typography>
            You are signed in. Refresh the page to sign in again.
          </Typography>
        </div>
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  )
}

export default App;
