import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Audit.css'

const QUESTIONS = [
  {
    text: 'How many hours do you work per week in total?',
    hint: 'Include everything — client work, admin, marketing, deep work, all of it.',
  },
  {
    text: 'How many of those hours are spent actually coaching clients?',
    hint: 'Discovery calls, sessions, group programmes — time with clients only.',
  },
  {
    text: 'How many hours go to admin tasks — emails, scheduling, invoicing?',
    hint: 'Anything operational: inbox, calendar management, chasing payments.',
  },
  {
    text: 'How many hours go to writing and sending proposals or follow-ups?',
    hint: 'Drafting offers, writing personalised follow-up emails, closing conversations.',
  },
  {
    text: 'How many hours go to marketing — posting, commenting, creating content?',
    hint: 'Social posts, newsletters, recording videos, engaging with your audience.',
  },
  {
    text: 'How many hours go to anything else in the business?',
    hint: 'Learning, planning, tech setup, finance — anything not covered above.',
  },
]

const slideVariants = {
  enter: (dir) => ({
    x: dir === 'forward' ? '60px' : '-60px',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: (dir) => ({
    x: dir === 'forward' ? '-60px' : '60px',
    opacity: 0,
    transition: { duration: 0.25, ease: 'easeIn' },
  }),
}

export default function Audit({ onComplete }) {
  const [current, setCurrent] = useState(0)
  const [values, setValues] = useState(Array(QUESTIONS.length).fill(''))
  const [error, setError] = useState('')
  const [direction, setDirection] = useState('forward')

  const progress = (current / QUESTIONS.length) * 100
  const isLast = current === QUESTIONS.length - 1

  function handleChange(e) {
    const updated = [...values]
    updated[current] = e.target.value
    setValues(updated)
    setError('')
  }

  function handleNext() {
    const val = parseFloat(values[current])
    if (isNaN(val) || val < 0) {
      setError('Please enter a valid number.')
      return
    }
    if (isLast) {
      onComplete(values.map(v => parseFloat(v) || 0))
    } else {
      setDirection('forward')
      setCurrent(c => c + 1)
    }
  }

  function handleBack() {
    if (current === 0) return
    setDirection('back')
    setCurrent(c => c - 1)
    setError('')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleNext()
  }

  return (
    <motion.div
      className="audit"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="audit-inner">
        {/* Progress bar */}
        <div className="progress-track">
          <motion.div
            className="progress-fill"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>

        {/* Question slide */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            className="question-block"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            <span className="q-eyebrow">Question {current + 1} of {QUESTIONS.length}</span>
            <p className="q-text">{QUESTIONS[current].text}</p>
            <p className="q-hint">{QUESTIONS[current].hint}</p>

            <div className="input-wrap">
              <input
                type="number"
                min="0"
                className="hour-input"
                value={values[current]}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder="0"
                autoFocus
              />
              <span className="input-unit">hrs</span>
            </div>

            {error && <p className="error-msg">{error}</p>}

            <div className="btn-row">
              {current > 0 && (
                <button className="btn-back" onClick={handleBack}>
                  ← Back
                </button>
              )}
              <motion.button
                className="btn-next"
                onClick={handleNext}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                {isLast ? 'See My Results' : 'Next →'}
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
