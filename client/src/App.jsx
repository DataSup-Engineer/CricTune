import { useState, useEffect, useRef } from 'react'
import { Play, Square, Volume2, VolumeX } from 'lucide-react'
import LiveFeed from './components/LiveFeed'
import { startMockFeed, stopMockFeed } from './services/mockCommentary'
import { synthesizeAndPlay, stopAudio } from './utils/speech'

function App() {
  const [isLive, setIsLive] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [feed, setFeed] = useState([])
  const [voice, setVoice] = useState('en-US-Journey-F')
  const [serverHealthy, setServerHealthy] = useState(false)

  // Check backend health
  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'ok') setServerHealthy(true)
      })
      .catch(() => setServerHealthy(false))
  }, [])

  const handleNewCommentary = async (commentaryItem) => {
    setFeed(prev => [commentaryItem, ...prev])
    
    if (!isMuted) {
      try {
        await synthesizeAndPlay(commentaryItem.text, voice)
      } catch (err) {
        console.error("Failed to play audio", err)
      }
    }
  }

  const toggleSimulation = () => {
    if (isLive) {
      stopMockFeed()
      stopAudio()
      setIsLive(false)
    } else {
      setFeed([]) // Clear feed on start
      startMockFeed(handleNewCommentary)
      setIsLive(true)
    }
  }

  const toggleMute = () => {
    if (!isMuted) {
      stopAudio()
    }
    setIsMuted(!isMuted)
  }

  return (
    <div className="app-container">
      <header>
        <h1>CricTune</h1>
        <p className="subtitle">Live Audio Cricket Commentary</p>
      </header>

      <div className="controls-card">
        <div className="status-indicator">
          <div className={`dot ${isLive ? '' : 'offline'}`}></div>
          {isLive ? 'Match in Progress' : 'Simulation Paused'}
          {!serverHealthy && <span style={{color: '#ef4444', marginLeft: '10px'}}>(Backend Offline)</span>}
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <select 
            className="voice-selector" 
            value={voice} 
            onChange={(e) => setVoice(e.target.value)}
          >
            <option value="en-US-Journey-F">Journey (Female)</option>
            <option value="en-US-Journey-D">Journey (Male)</option>
            <option value="en-GB-Standard-A">British (Female)</option>
            <option value="en-IN-Standard-B">Indian (Male)</option>
            <option value="en-AU-Standard-B">Australian (Male)</option>
          </select>

          <button className="btn" onClick={toggleMute} title={isMuted ? "Unmute" : "Mute"}>
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>

          <button 
            className={`btn ${isLive ? 'active' : ''}`} 
            onClick={toggleSimulation}
            disabled={!serverHealthy && !isLive}
          >
            {isLive ? (
              <><Square size={20} /> Stop Live</>
            ) : (
              <><Play size={20} /> Start Live</>
            )}
          </button>
        </div>
      </div>

      <LiveFeed feed={feed} />
    </div>
  )
}

export default App
