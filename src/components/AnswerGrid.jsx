import AnswerCard from './AnswerCard'

export default function AnswerGrid({ choices, selectedId, correctId, answered, onSelect }) {
  function getState(bird) {
    if (!answered) return 'idle'
    if (bird.id === correctId) return 'correct'
    if (bird.id === selectedId) return 'wrong'
    return 'idle'
  }

  return (
    <div className="answer-grid">
      {choices.map((bird) => (
        <AnswerCard
          key={bird.id}
          bird={bird}
          state={getState(bird)}
          onClick={() => !answered && onSelect(bird.id)}
          disabled={answered}
        />
      ))}
    </div>
  )
}
