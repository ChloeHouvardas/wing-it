import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useQuizContext } from '../context/QuizContext'
import { useDiscoveryLog } from '../hooks/useDiscoveryLog'
import BirdCard from '../components/BirdCard'

export default function Results() {
  const { status, score, totalRounds, sessionResults } = useQuizContext()
  const { addBird } = useDiscoveryLog()
  const navigate = useNavigate()

  useEffect(() => {
    if (status !== 'finished') navigate('/setup', { replace: true })
  }, [status, navigate])

  useEffect(() => {
    if (status !== 'finished') return
    sessionResults.forEach(({ bird, correct }) => {
      if (correct) addBird(bird.id)
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (status !== 'finished') return null

  const pct = Math.round((score / totalRounds) * 100)
  const grade =
    pct >= 80 ? 'Excellent!' :
    pct >= 60 ? 'Good job!' :
    pct >= 40 ? 'Keep practising!' :
    'Just getting started!'

  return (
    <div className="results">
      <div className="results__card">
        <h1 className="results__title">Quiz complete!</h1>

        <div className="results__score-circle">
          <span className="results__score-num">{score}</span>
          <span className="results__score-total">of {totalRounds}</span>
        </div>

        <p className="results__grade">{grade}</p>

        <p className="results__section-title">Birds this round</p>

        <div className="results__bird-list">
          {sessionResults.map(({ bird, correct }, i) => (
            <div key={i} className={`results__bird-row results__bird-row--${correct ? 'correct' : 'wrong'}`}>
              <span className="results__bird-icon">{correct ? '✓' : '✗'}</span>
              <BirdCard bird={bird} size="sm" />
            </div>
          ))}
        </div>
      </div>

      <div className="results__actions">
        <Link to="/setup" className="btn btn-primary">PLAY AGAIN</Link>
        <Link to="/discovery" className="btn btn-outline">DISCOVERY LOG</Link>
      </div>
    </div>
  )
}
