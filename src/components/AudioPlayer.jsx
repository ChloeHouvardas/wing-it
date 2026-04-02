import { useEffect, useRef, useState } from 'react'

export default function AudioPlayer({ src }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [needsGesture, setNeedsGesture] = useState(false)

  useEffect(() => {
    if (!src) return
    const audio = audioRef.current
    setNeedsGesture(false)
    setPlaying(false)

    const tryPlay = () => {
      audio.play().catch(() => setNeedsGesture(true))
    }

    if (audio.readyState >= 2) {
      tryPlay()
    } else {
      audio.addEventListener('canplay', tryPlay, { once: true })
    }
  }, [src])

  useEffect(() => {
    const audio = audioRef.current
    const onPlay  = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onEnded = () => setPlaying(false)
    audio.addEventListener('play',  onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)
    return () => {
      audio.removeEventListener('play',  onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
    }
  }, [])

  function handleClick() {
    const audio = audioRef.current
    if (playing) {
      audio.pause()
    } else {
      audio.currentTime = 0
      audio.play().then(() => setNeedsGesture(false)).catch(() => setNeedsGesture(true))
    }
  }

  const statusText = needsGesture ? 'TAP TO PLAY' : playing ? 'CHIRPING...' : 'REPLAY'

  return (
    <div className="audio-player">
      <audio ref={audioRef} src={src} preload="auto" />

      <div className={`audio-ring ${playing ? 'audio-ring--playing' : ''}`}>
        <div className="audio-ring__outer" />
        <div className="audio-ring__mid" />
        <button
          className="audio-ring__btn"
          onClick={handleClick}
          aria-label={playing ? 'Pause bird call' : 'Play bird call'}
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>

        {/* Bird perched at top */}
        <div className="audio-ring__bird" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="var(--color-primary)">
            <path d="M12 3C9.5 3 7.5 4.5 7 6.5 5.5 6 4 6.8 4 8.5c0 1.5 1.2 2.5 2.5 2.5H17c1.4 0 2.5-1.1 2.5-2.5C19.5 7 18.5 6 17.2 6 16.8 4.3 15 3 12 3z" />
            <line x1="9"  y1="11" x2="8"  y2="14" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="15" y1="11" x2="16" y2="14" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <div className="audio-status">
        <span className="audio-status__note">🎵</span>
        <span>{statusText}</span>
      </div>
    </div>
  )
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="var(--color-primary)" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="var(--color-primary)" aria-hidden="true">
      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
    </svg>
  )
}
