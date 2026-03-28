import { motion } from 'framer-motion';

const SHARE_TEXT = (berry) =>
  `私の推しベリーは「${berry.name}」！\n${berry.catchphrase}\n\n#推しベリー診断 #福島ブルーベリーファーム #埼玉嵐山`;

export default function ResultScreen({ berry, onRetry }) {
  const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(SHARE_TEXT(berry))}`;

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--berry-bg)',
      overflowY: 'auto',
    }}>
      {/* Result hero */}
      <div style={{
        background: berry.gradient,
        padding: '40px 24px 32px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        flexShrink: 0,
      }}>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            fontSize: 13,
            color: 'rgba(255,255,255,0.8)',
            letterSpacing: '0.08em',
            marginBottom: 8,
            fontWeight: 600,
          }}
        >
          あなたの推しベリーは...
        </motion.p>

        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
          style={{ fontSize: 80, marginBottom: 16, lineHeight: 1 }}
        >
          {berry.emoji}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p style={{
            fontSize: 11,
            color: 'rgba(255,255,255,0.7)',
            letterSpacing: '0.1em',
            marginBottom: 4,
            fontWeight: 500,
          }}>
            {berry.type}
          </p>
          <h1 style={{
            fontSize: 36,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
            marginBottom: 4,
          }}>
            {berry.name}
          </h1>
          <p style={{
            fontSize: 13,
            color: 'rgba(255,255,255,0.7)',
            letterSpacing: '0.03em',
          }}>
            {berry.nameEn}
          </p>
        </motion.div>
      </div>

      {/* Catchphrase */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        style={{
          margin: '20px 20px 0',
          background: '#FFFFFF',
          borderRadius: 20,
          padding: '18px 20px',
          boxShadow: '0 4px 20px rgba(91,33,182,0.08)',
        }}
      >
        <p style={{
          fontSize: 16,
          fontWeight: 700,
          color: 'var(--berry-mid)',
          lineHeight: 1.6,
          textAlign: 'center',
        }}>
          「{berry.catchphrase}」
        </p>
      </motion.div>

      {/* Info cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}
      >
        <InfoCard icon="🫐" label="味の特徴" text={berry.description} />
        <InfoCard icon="📅" label="旬の時期" text={berry.season} highlight />
        <InfoCard icon="🍽️" label="おすすめの食べ方" text={berry.eating} />
      </motion.div>

      {/* Action buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        style={{
          padding: '4px 20px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <a
          href={shareUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'block',
            background: '#000000',
            color: '#FFFFFF',
            textAlign: 'center',
            padding: '15px',
            borderRadius: 14,
            textDecoration: 'none',
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: '0.02em',
          }}
        >
          𝕏 でシェアする
        </a>

        <a
          href="https://www.instagram.com/fukushimabbf/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'block',
            background: 'linear-gradient(135deg, #F58529, #DD2A7B, #8134AF)',
            color: '#FFFFFF',
            textAlign: 'center',
            padding: '15px',
            borderRadius: 14,
            textDecoration: 'none',
            fontSize: 15,
            fontWeight: 700,
          }}
        >
          📸 Instagramを見る
        </a>

        <button
          onClick={onRetry}
          style={{
            background: 'transparent',
            color: 'var(--text-muted)',
            fontSize: 14,
            padding: '12px',
            borderRadius: 14,
            border: '1.5px solid #DDD6FE',
            fontWeight: 600,
          }}
        >
          もう一度診断する
        </button>
      </motion.div>

      {/* Farm footer */}
      <div style={{
        background: 'linear-gradient(135deg, #2D1B69, #5B21B6)',
        padding: '20px 24px',
        textAlign: 'center',
        flexShrink: 0,
      }}>
        <p style={{ fontSize: 14, fontWeight: 700, color: '#FFFFFF', marginBottom: 4 }}>
          🫐 福島ブルーベリーファーム
        </p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
          埼玉県嵐山町 · 30種類以上のブルーベリーと栗<br />
          ブルーベリー狩り・出荷・直売 承っています
        </p>
      </div>
    </div>
  );
}

function InfoCard({ icon, label, text, highlight }) {
  return (
    <div style={{
      background: highlight ? 'linear-gradient(135deg, #EDE9FE, #DDD6FE)' : '#FFFFFF',
      borderRadius: 16,
      padding: '16px 18px',
      boxShadow: '0 2px 12px rgba(91,33,182,0.06)',
    }}>
      <p style={{
        fontSize: 11,
        fontWeight: 700,
        color: 'var(--berry-mid)',
        letterSpacing: '0.08em',
        marginBottom: 6,
      }}>
        {icon} {label}
      </p>
      <p style={{
        fontSize: 14,
        color: 'var(--text-dark)',
        lineHeight: 1.7,
        fontWeight: highlight ? 700 : 400,
      }}>
        {text}
      </p>
    </div>
  );
}
