import { useState, useCallback } from 'react'
import { birds } from '../data/birds'

function fisherYates(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function buildRounds(totalRounds, difficulty) {
  const shuffled = fisherYates(birds)
  const answerBirds = shuffled.slice(0, totalRounds)
  const distractorPool = shuffled.slice(totalRounds)
  const choiceCount = difficulty === 'easy' ? 3 : 6

  return answerBirds.map((bird) => {
    const needed = choiceCount - 1
    const distractors = fisherYates(distractorPool).slice(0, needed)
    const choices = fisherYates([bird, ...distractors])
    return { bird, choices }
  })
}

const INITIAL_STATE = {
  status: 'idle',
  difficulty: 'easy',
  totalRounds: 10,
  rounds: [],
  currentRoundIndex: 0,
  score: 0,
  sessionResults: [],
}

export function useQuiz() {
  const [state, setState] = useState(INITIAL_STATE)

  const startQuiz = useCallback((difficulty, totalRounds) => {
    const rounds = buildRounds(totalRounds, difficulty)
    setState({
      status: 'ready',
      difficulty,
      totalRounds,
      rounds,
      currentRoundIndex: 0,
      score: 0,
      sessionResults: [],
    })
  }, [])

  const submitAnswer = useCallback((birdId) => {
    setState((prev) => {
      const currentRound = prev.rounds[prev.currentRoundIndex]
      const correct = birdId === currentRound.bird.id
      return {
        ...prev,
        status: 'answered',
        score: correct ? prev.score + 1 : prev.score,
        sessionResults: [
          ...prev.sessionResults,
          { bird: currentRound.bird, correct },
        ],
      }
    })
  }, [])

  const advanceRound = useCallback(() => {
    setState((prev) => {
      const nextIndex = prev.currentRoundIndex + 1
      if (nextIndex >= prev.totalRounds) {
        return { ...prev, status: 'finished' }
      }
      return {
        ...prev,
        status: 'ready',
        currentRoundIndex: nextIndex,
      }
    })
  }, [])

  const currentRound = state.rounds[state.currentRoundIndex] || null

  return {
    ...state,
    currentRound,
    startQuiz,
    submitAnswer,
    advanceRound,
  }
}
