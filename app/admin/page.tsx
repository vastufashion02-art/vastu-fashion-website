
'use client'

import { useState } from 'react'
import { supabase } from '../../lib/supabase';

export default function AdminPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin() {
    setLoading(true)
    setMessage('')

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    setLoading(false)

    if (error) {
      setMessage('Login failed: ' + error.message)
    } else {
      setMessage('Login successful! Admin account connected.')
    }
  }

  return (
    <main style={{
      minHeight: '100vh',
      background: '#111',
      color: 'white',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '400px',
        margin: '60px auto',
        background: '#222',
        padding: '30px',
        borderRadius: '12px'
      }}>
        <h1>VASTU FASHION</h1>
        <h2>Admin Login</h2>

        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: '100%', padding: '13px', marginTop: '20px' }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: '100%', padding: '13px', marginTop: '12px' }}
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            width: '100%',
            padding: '14px',
            marginTop: '20px',
            background: '#d4ad70',
            border: 'none',
            fontWeight: 'bold'
          }}
        >
          {loading ? 'PLEASE WAIT...' : 'LOGIN'}
        </button>

        <p>{message}</p>
      </div>
    </main>
  )
}
