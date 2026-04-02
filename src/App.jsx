import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QuizProvider } from './context/QuizContext'
import Landing from './pages/Landing'
import Setup from './pages/Setup'
import Quiz from './pages/Quiz'
import Results from './pages/Results'
import DiscoveryLog from './pages/DiscoveryLog'

export default function App() {
  return (
    <BrowserRouter>
      <QuizProvider>
        <div className="app">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/setup" element={<Setup />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/results" element={<Results />} />
            <Route path="/discovery" element={<DiscoveryLog />} />
          </Routes>
        </div>
      </QuizProvider>
    </BrowserRouter>
  )
}
