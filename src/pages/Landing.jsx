import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="landing">
      <div className="landing__card">
        <div className="landing__icon-wrap">
          <BirdIcon />
        </div>

        <h1 className="landing__title">
          <span className="landing__title-dark">Wing </span>
          <span className="landing__title-blue">It</span>
        </h1>

        <p className="landing__subtitle">
          Listen closely to the sounds of nature and guess which feathered friend is calling!
        </p>

        <Link to="/setup" className="btn btn-primary btn-large landing__play-btn">
          PLAY NOW
        </Link>
      </div>

      <Link to="/discovery" className="landing__discovery-link">
        View your Discovery Log
      </Link>
    </div>
  )
}

function BirdIcon() {
  return (
    <svg viewBox="0 0 54 54" fill="none" aria-hidden="true">
      <ellipse cx="27" cy="30" rx="14" ry="11" fill="#1A9FD6" />
      <circle cx="36" cy="22" r="10" fill="#1A9FD6" />
      <circle cx="40" cy="20" r="3" fill="white" />
      <circle cx="41" cy="20" r="1.5" fill="#1C2B5E" />
      <path d="M44 22 L50 20 L44 24 Z" fill="#FFB800" />
      <path d="M22 38 L18 46" stroke="#1A9FD6" strokeWidth="3" strokeLinecap="round" />
      <path d="M32 38 L36 46" stroke="#1A9FD6" strokeWidth="3" strokeLinecap="round" />
      <path d="M16 46 L22 46" stroke="#1A9FD6" strokeWidth="3" strokeLinecap="round" />
      <path d="M33 46 L39 46" stroke="#1A9FD6" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
