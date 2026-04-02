export default function FeedbackBanner({ correct, correctBirdName }) {
  if (correct === null) return null

  return (
    <div className={`feedback-banner feedback-banner--${correct ? 'correct' : 'wrong'}`} role="status">
      {correct ? (
        <span>Correct!</span>
      ) : (
        <span>
          Not quite — it was the <strong>{correctBirdName}</strong>
        </span>
      )}
    </div>
  )
}
