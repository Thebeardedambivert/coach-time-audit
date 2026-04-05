import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Landing from './screens/Landing'
import Audit from './screens/Audit'
import Results from './screens/Results'
import './App.css'

export default function App() {
  const [screen, setScreen] = useState('landing')
  const [answers, setAnswers] = useState([])

  function handleStart() { setScreen('audit') }
  function handleComplete(data) { setAnswers(data); setScreen('results') }
  function handleRestart() { setAnswers([]); setScreen('landing') }

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {screen === 'landing' && <Landing key="landing" onStart={handleStart} />}
        {screen === 'audit'   && <Audit   key="audit"   onComplete={handleComplete} />}
        {screen === 'results' && <Results key="results" answers={answers} onRestart={handleRestart} />}
      </AnimatePresence>
    </div>
  )
}
