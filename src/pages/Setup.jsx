import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useQuizContext } from '../context/QuizContext'

export default function Setup() {
  const [difficulty, setDifficulty] = useState('easy')
  const [rounds, setRounds] = useState(10)
  const { startQuiz } = useQuizContext()
  const navigate = useNavigate()

  function handleStart() {
    startQuiz(difficulty, rounds)
    navigate('/quiz')
  }

  return (
    <div className="setup">
      <div className="setup__card">
        <Link to="/" className="back-link" style={{ alignSelf: 'flex-start', color: 'var(--color-text-muted)' }}>← Back</Link>
        <h1 className="setup__title">Set up your quiz</h1>

        <div>
          <p className="setup__section-title">Difficulty</p>
          <div className="setup__options">
            {[
              { value: 'easy', label: 'Easy', description: '3 choices' },
              { value: 'hard', label: 'Hard', description: '6 choices' },
            ].map((opt) => (
              <label
                key={opt.value}
                className={`setup__option ${difficulty === opt.value ? 'setup__option--selected' : ''}`}
              >
                <input
                  type="radio"
                  name="difficulty"
                  value={opt.value}
                  checked={difficulty === opt.value}
                  onChange={() => setDifficulty(opt.value)}
                  className="sr-only"
                />
                <span className="setup__option-label">{opt.label}</span>
                <span className="setup__option-desc">{opt.description}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <p className="setup__section-title">Rounds</p>
          <div className="setup__options">
            {[5, 10, 20].map((n) => (
              <label
                key={n}
                className={`setup__option ${rounds === n ? 'setup__option--selected' : ''}`}
              >
                <input
                  type="radio"
                  name="rounds"
                  value={n}
                  checked={rounds === n}
                  onChange={() => setRounds(n)}
                  className="sr-only"
                />
                <span className="setup__option-label">{n}</span>
                <span className="setup__option-desc">rounds</span>
              </label>
            ))}
          </div>
        </div>

        <button className="btn btn-primary btn-large" style={{ width: '100%' }} onClick={handleStart}>
          START QUIZ
        </button>
      </div>
    </div>
  )
}
