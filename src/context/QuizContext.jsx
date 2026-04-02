import { createContext, useContext } from 'react'
import { useQuiz } from '../hooks/useQuiz'

const QuizContext = createContext(null)

export function QuizProvider({ children }) {
  const quiz = useQuiz()
  return <QuizContext.Provider value={quiz}>{children}</QuizContext.Provider>
}

export function useQuizContext() {
  const ctx = useContext(QuizContext)
  if (!ctx) throw new Error('useQuizContext must be used inside QuizProvider')
  return ctx
}
