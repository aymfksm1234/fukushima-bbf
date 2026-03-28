import { useRef } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

export default function SwipeCard({ question, onSwipe, isTop, stackIndex }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-180, 180], [-20, 20]);
  const likeOpacity = useTransform(x, [20, 90], [0, 1]);
  const nopeOpacity = useTransform(x, [-90, -20], [1, 0]);
  const cardOpacity = useTransform(x, [-250, -150, 0, 150, 250], [0, 1, 1, 1, 0]);
  const dragging = useRef(false);

  async function handleDragEnd(_, info) {
    const threshold = 100;
    const velocityThreshold = 400;
    if (info.offset.x > threshold || info.velocity.x > velocityThreshold) {
      await animate(x, 600, { duration: 0.25, ease: 'easeOut' });
      onSwipe('right');
    } else if (info.offset.x < -threshold || info.velocity.x < -velocityThreshold) {
      await animate(x, -600, { duration: 0.25, ease: 'easeOut' });
      onSwipe('left');
    } else {
      animate(x, 0, { type: 'spring', stiffness: 350, damping: 30 });
    }
  }

  const scaleVal = 1 - stackIndex * 0.04;
  const yVal = stackIndex * 14;

  if (!isTop) {
    return (
      <motion.div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          scale: scaleVal,
          y: yVal,
          zIndex: 10 - stackIndex,
          borderRadius: 28,
          background: '#FFFFFF',
          boxShadow: '0 4px 20px rgba(91,33,182,0.1)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      />
    );
  }

  return (
    <motion.div
      style={{
        x,
        rotate,
        opacity: cardOpacity,
        position: 'absolute',
        width: '100%',
        height: '100%',
        zIndex: 20,
        cursor: 'grab',
        touchAction: 'none',
      }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragEnd={handleDragEnd}
      whileTap={{ cursor: 'grabbing', scale: 1.01 }}
    >
      <div style={{
        width: '100%',
        height: '100%',
        borderRadius: 28,
        background: '#FFFFFF',
        boxShadow: '0 12px 48px rgba(91,33,182,0.2)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 28px 80px',
        position: 'relative',
        overflow: 'hidden',
        userSelect: 'none',
      }}>
        {/* Like overlay */}
        <motion.div style={{
          position: 'absolute',
          top: 20,
          left: 20,
          opacity: likeOpacity,
          background: 'rgba(16,185,129,0.12)',
          border: '3px solid #10B981',
          borderRadius: 12,
          padding: '6px 14px',
          transform: 'rotate(-8deg)',
        }}>
          <span style={{ color: '#10B981', fontWeight: 900, fontSize: 20 }}>すき！💕</span>
        </motion.div>

        {/* Nope overlay */}
        <motion.div style={{
          position: 'absolute',
          top: 20,
          right: 20,
          opacity: nopeOpacity,
          background: 'rgba(239,68,68,0.12)',
          border: '3px solid #EF4444',
          borderRadius: 12,
          padding: '6px 14px',
          transform: 'rotate(8deg)',
        }}>
          <span style={{ color: '#EF4444', fontWeight: 900, fontSize: 20 }}>ちがう 🙅</span>
        </motion.div>

        {/* Decorative gradient circle */}
        <div style={{
          position: 'absolute',
          top: -60,
          right: -60,
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #EDE9FE, #DDD6FE)',
          opacity: 0.5,
        }} />

        {/* Content */}
        <div style={{ textAlign: 'center', zIndex: 1 }}>
          <div style={{ fontSize: 72, marginBottom: 20, lineHeight: 1 }}>
            {question.emoji}
          </div>
          <h2 style={{
            fontSize: 22,
            fontWeight: 900,
            color: '#1E1B4B',
            lineHeight: 1.4,
            marginBottom: 16,
            letterSpacing: '-0.01em',
          }}>
            {question.title}
          </h2>
          <p style={{
            fontSize: 15,
            color: '#6B7280',
            lineHeight: 1.7,
            maxWidth: 280,
          }}>
            {question.description}
          </p>
        </div>

        {/* Swipe hints */}
        <div style={{
          position: 'absolute',
          bottom: 28,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'space-between',
          padding: '0 28px',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 13,
            color: '#EF4444',
            fontWeight: 600,
          }}>
            <span style={{ fontSize: 16 }}>←</span>
            {question.leftLabel}
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 13,
            color: '#10B981',
            fontWeight: 600,
          }}>
            {question.rightLabel}
            <span style={{ fontSize: 16 }}>→</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
