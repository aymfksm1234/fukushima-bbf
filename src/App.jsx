import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import HeroScreen from './components/HeroScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import { questions } from './data/questions';

const PHASES = { HERO: 'hero', QUIZ: 'quiz', RESULT: 'result' };

const pageVariants = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
};

export default function App() {
  const [phase, setPhase] = useState(PHASES.HERO);
  const [result, setResult] = useState(null);

  const handleStart = useCallback(() => setPhase(PHASES.QUIZ), []);

  const handleComplete = useCallback((berry) => {
    setResult(berry);
    setPhase(PHASES.RESULT);
  }, []);

  const handleRetry = useCallback(() => {
    setResult(null);
    setPhase(PHASES.HERO);
  }, []);

  return (
    <div style={{
      width: '100%',
      height: '100%',
      maxWidth: 430,
      margin: '0 auto',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 0 80px rgba(91,33,182,0.15)',
    }}>
      <AnimatePresence mode="wait">
        {phase === PHASES.HERO && (
          <motion.div
            key="hero"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <HeroScreen onStart={handleStart} />
          </motion.div>
        )}

        {phase === PHASES.QUIZ && (
          <motion.div
            key="quiz"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <QuizScreen questions={questions} onComplete={handleComplete} />
          </motion.div>
        )}

        {phase === PHASES.RESULT && result && (
          <motion.div
            key="result"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <ResultScreen berry={result} onRetry={handleRetry} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
