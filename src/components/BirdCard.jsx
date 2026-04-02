import { useState } from 'react'

export default function BirdCard({ bird, size = 'md', showScientific = false }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className={`bird-card bird-card--${size}`}>
      <div className="bird-card__img-wrapper">
        {imgError ? (
          <div className="bird-card__img-fallback" aria-label={bird.commonName}>
            <BirdSilhouette />
          </div>
        ) : (
          <img
            src={bird.imageURL}
            alt={bird.commonName}
            className="bird-card__img"
            onError={() => setImgError(true)}
          />
        )}
      </div>
      <div className="bird-card__info">
        <p className="bird-card__name">{bird.commonName}</p>
        {showScientific && (
          <p className="bird-card__scientific">{bird.scientificName}</p>
        )}
      </div>
    </div>
  )
}

function BirdSilhouette() {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
      <path d="M32 10c-3 0-6 1.5-8 4-1.5 1.8-2 4-1.5 6-3-1-6.5-.5-9 2-3 3-3.5 7.5-1 11 1.5 2 4 3.5 6.5 3.5H20l-4 14h4l2-8h20l2 8h4l-4-14h1c2.5 0 5-1.5 6.5-3.5 2.5-3.5 2-8-1-11-2.5-2.5-6-3-9-2 .5-2 0-4.2-1.5-6-2-2.5-5-4-8-4z" />
    </svg>
  )
}
