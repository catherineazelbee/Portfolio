import { useEffect, useState } from 'react'
import Navbar from '../../components/Navbar'
import '../../styles/shared.css'
import '../../styles/showcase.css'

// SHA-256 of the access password (the plain password is not stored in the code)
const PASSWORD_HASH = '7a3eef356dd3e8afc45d96ea4a28d514408dcb4a13369e2ef294e8bcf98cb6d1'
const STORAGE_KEY = 'sd9-unlocked'

async function sha256(text) {
  const bytes = new TextEncoder().encode(text)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function PasswordGate({ onUnlock }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [checking, setChecking] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setChecking(true)
    const hash = await sha256(password)
    setChecking(false)

    if (hash === PASSWORD_HASH) {
      sessionStorage.setItem(STORAGE_KEY, 'true')
      onUnlock()
    } else {
      setError(true)
      setPassword('')
    }
  }

  return (
    <div className="password-gate">
      <form className="password-form" onSubmit={handleSubmit}>
        <h1>Protected Project</h1>
        <p>Enter the password to view this page.</p>

        <input
          type="password"
          className="password-input"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            setError(false)
          }}
          placeholder="Password"
          aria-label="Password"
          aria-invalid={error}
          autoComplete="off"
          autoFocus
        />

        {error && (
          <p className="password-error" role="alert">
            Incorrect password. Please try again.
          </p>
        )}

        <button type="submit" className="password-submit" disabled={checking || !password}>
          Enter
        </button>
      </form>
    </div>
  )
}

function SD9() {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(STORAGE_KEY) === 'true'
  )

  // Keep this page out of search engines
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => document.head.removeChild(meta)
  }, [])

  return (
    <>
      <Navbar />

      {!unlocked ? (
        <PasswordGate onUnlock={() => setUnlocked(true)} />
      ) : (
        <>
          <div className="title">
            <h1>SD9</h1>
          </div>

          <div className="container">
            {/* Video Container */}
            {/* <div className="video-container">
              <video className="animation-video" src={sd9Video} controls autoPlay loop />
            </div> */}

            {/* Content Container */}
            <div className="content-container">
              <div className="credit">
                <p>Credits and tools used go here</p>
              </div>

              <div className="project-info-container">
                <h1>Project Description</h1>
                <div className="project-info-text">
                  <p>Project description goes here.</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default SD9
