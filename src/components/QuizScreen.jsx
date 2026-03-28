import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SwipeCard from './SwipeCard';
import { berries } from '../data/berries';

function computeResult(swipes) {
  const prefs = {};
  swipes.forEach(({ question, direction }) => {
    const effects = direction === 'right' ? question.rightEffect : question.leftEffect;
    Object.entries(effects).forEach(([tag, weight]) => {
      prefs[tag] = (prefs[tag] || 0) + weight;
    });
  });

  const scored = berries.map(berry => {
    let score = 0;
    Object.entries(prefs).forEach(([tag, prefWeight]) => {
      const val = berry.traits[tag] ?? 3;
      score += prefWeight * val;
    });
    return { berry, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0].berry;
}

export default function QuizScreen({ questions, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [swipes, setSwipes] = useState([]);
  const [locked, setLocked] = useState(false);

  const handleSwipe = useCallback((direction) => {
    if (locked) return;
    setLocked(true);

    const newSwipe = { question: questions[currentIndex], direction };
    const newSwipes = [...swipes, newSwipe];
    setSwipes(newSwipes);

    setTimeout(() => {
      if (currentIndex + 1 >= questions.length) {
        onComplete(computeResult(newSwipes));
      } else {
        setCurrentIndex(prev => prev + 1);
        setLocked(false);
      }
    }, 350);
  }, [locked, currentIndex, swipes, questions, onComplete]);

  const progress = ((currentIndex) / questions.length) * 100;
  const visibleQuestions = questions.slice(currentIndex, currentIndex + 3);

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--berry-bg)',
    }}>
      {/* Header */}
      <div style={{
        padding: '20px 24px 12px',
        flexShrink: 0,
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--berry-mid)' }}>
            推しベリー診断
          </span>
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            {currentIndex + 1} / {questions.length}
          </span>
        </div>
        {/* Progress bar */}
        <div style={{
          height: 4,
          background: '#DDD6FE',
          borderRadius: 100,
          overflow: 'hidden',
        }}>
          <motion.div
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #7C3AED, #A78BFA)',
              borderRadius: 100,
            }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Card stack */}
      <div style={{
        flex: 1,
        padding: '8px 20px 0',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{
          position: 'relative',
          width: '100%',
          maxWidth: 380,
          height: '100%',
          maxHeight: 440,
        }}>
          <AnimatePresence>
            {visibleQuestions.map((q, i) => (
              <SwipeCard
                key={q.id}
                question={q}
                isTop={i === 0}
                stackIndex={i}
                onSwipe={i === 0 ? handleSwipe : undefined}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Action buttons */}
      <div style={{
        padding: '20px 24px 32px',
        display: 'flex',
        justifyContent: 'center',
        gap: 24,
        flexShrink: 0,
      }}>
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          onClick={() => !locked && handleSwipe('left')}
          disabled={locked}
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: '#FFFFFF',
            boxShadow: '0 4px 20px rgba(239,68,68,0.2)',
            fontSize: 26,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid rgba(239,68,68,0.2)',
            opacity: locked ? 0.5 : 1,
          }}
        >
          ✕
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          onClick={() => !locked && handleSwipe('right')}
          disabled={locked}
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #5B21B6, #7C3AED)',
            boxShadow: '0 4px 20px rgba(91,33,182,0.35)',
            fontSize: 26,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            opacity: locked ? 0.5 : 1,
          }}
        >
          💕
        </motion.button>
      </div>
    </div>
  );
}
