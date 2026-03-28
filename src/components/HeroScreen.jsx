import { motion } from 'framer-motion';

export default function HeroScreen({ onStart }) {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(160deg, #2D1B69 0%, #5B21B6 45%, #7C3AED 100%)',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background blobs */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: 80 + i * 40,
            height: 80 + i * 40,
            borderRadius: '50%',
            background: 'rgba(167, 139, 250, 0.1)',
            top: `${10 + i * 15}%`,
            left: `${5 + i * 17}%`,
          }}
          animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', zIndex: 1, maxWidth: 380 }}
      >
        {/* Farm badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          style={{
            display: 'inline-block',
            background: 'rgba(255,255,255,0.15)',
            border: '1px solid rgba(255,255,255,0.3)',
            borderRadius: 100,
            padding: '6px 16px',
            fontSize: 12,
            color: 'rgba(255,255,255,0.9)',
            letterSpacing: '0.05em',
            marginBottom: 20,
          }}
        >
          埼玉嵐山 🫐 福島ブルーベリーファーム
        </motion.div>

        {/* Main emoji */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ fontSize: 80, marginBottom: 20, lineHeight: 1 }}
        >
          🫐
        </motion.div>

        {/* Headline */}
        <h1 style={{
          fontSize: 28,
          fontWeight: 900,
          color: '#FFFFFF',
          lineHeight: 1.4,
          marginBottom: 12,
          letterSpacing: '-0.02em',
        }}>
          あなたの<span style={{ color: '#DDD6FE' }}>推しベリー</span>を<br />見つけよう！
        </h1>

        <p style={{
          fontSize: 14,
          color: 'rgba(255,255,255,0.75)',
          lineHeight: 1.7,
          marginBottom: 32,
        }}>
          6問のスワイプ診断で、30種類以上の中から<br />あなたにピッタリのブルーベリーをお届け。
        </p>

        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          style={{
            background: '#FFFFFF',
            color: '#5B21B6',
            fontSize: 17,
            fontWeight: 700,
            padding: '16px 40px',
            borderRadius: 100,
            boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
            letterSpacing: '0.02em',
            width: '100%',
            maxWidth: 280,
          }}
        >
          診断スタート ✨
        </motion.button>

        <p style={{
          marginTop: 16,
          fontSize: 12,
          color: 'rgba(255,255,255,0.5)',
        }}>
          右スワイプ → すき　/　左スワイプ → ちがう
        </p>
      </motion.div>
    </div>
  );
}
