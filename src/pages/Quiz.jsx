import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuizContext } from '../context/QuizContext'
import AudioPlayer from '../components/AudioPlayer'
import AnswerGrid from '../components/AnswerGrid'
import FeedbackBanner from '../components/FeedbackBanner'

export default function Quiz() {
  const {
    status,
    currentRound,
    currentRoundIndex,
    totalRounds,
    score,
    submitAnswer,
    advanceRound,
  } = useQuizContext()

  const [selectedId, setSelectedId] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (status === 'idle') navigate('/setup', { replace: true })
  }, [status, navigate])

  useEffect(() => {
    if (status === 'finished') navigate('/results', { replace: true })
  }, [status, navigate])

  useEffect(() => {
    setSelectedId(null)
  }, [currentRoundIndex])

  if (!currentRound || status === 'idle') return null

  const answered = status === 'answered'
  const correct = answered ? selectedId === currentRound.bird.id : null

  function handleSelect(birdId) {
    setSelectedId(birdId)
    submitAnswer(birdId)
  }

  return (
    <div className="quiz">
      {/* Top bar */}
      <div className="quiz__top">
        <div className="quiz__round-info">
          <span className="quiz__round-badge">
            ROUND {currentRoundIndex + 1} OF {totalRounds}
          </span>
          <h1 className="quiz__prompt">Who's calling?</h1>
        </div>
        <div className="quiz__score-badge">
          <span className="quiz__score-label">SCORE</span>
          <span className="quiz__score-num">{score}</span>
        </div>
      </div>

      {/* Circular audio player */}
      <div className="quiz__audio-center">
        <AudioPlayer src={currentRound.bird.audioURL} />
      </div>

      {answered && (
        <FeedbackBanner correct={correct} correctBirdName={currentRound.bird.commonName} />
      )}

      {/* Answer cards */}
      <AnswerGrid
        choices={currentRound.choices}
        selectedId={selectedId}
        correctId={currentRound.bird.id}
        answered={answered}
        onSelect={handleSelect}
      />

      {answered && (
        <div className="quiz__next">
          <button className="btn btn-primary btn-large" onClick={advanceRound}>
            {currentRoundIndex + 1 >= totalRounds ? 'SEE RESULTS' : 'NEXT BIRD'}
          </button>
        </div>
      )}
    </div>
  )
}
