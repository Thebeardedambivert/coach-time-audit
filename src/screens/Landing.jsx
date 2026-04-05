import { motion } from 'framer-motion'
import './Landing.css'

export default function Landing({ onStart }) {
  return (
    <motion.div
      className="landing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="landing-inner">
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          60-second audit
        </motion.span>

        <motion.h1
          className="landing-headline"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.55 }}
        >
          Find out how much of your week is actually yours.
        </motion.h1>

        <motion.p
          className="landing-subheadline"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.55 }}
        >
          A 60-second audit for independent coaches and consultants.
        </motion.p>

        <motion.div
          className="landing-copy"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.55 }}
        >
          <p>
            Most coaches spend less than 20% of their time actually coaching.
            The rest disappears into admin, proposals, and follow-ups they
            never see coming.
          </p>
          <p>This audit shows you exactly where it goes.</p>
        </motion.div>

        <motion.button
          className="btn-start"
          onClick={onStart}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Start the Audit
        </motion.button>
      </div>
    </motion.div>
  )
}
