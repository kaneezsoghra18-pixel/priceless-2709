import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { sideCannons, burst } from '../lib/confetti';
import { LETTER_PARAS } from '../lib/letter';
import { downloadKeepsakePng } from '../lib/keepsake';
import { CLIP, playClip } from '../lib/roomSounds';

interface Props {
  onContinue?: () => void;
  onRestart?: () => void;
  onReplay?: () => void;
  stage: 'receipt' | 'letter';
  onStageChange: (stage: 'receipt' | 'letter') => void;
}

export default function RoomCheckout({ onContinue, onRestart, onReplay, stage, onStageChange }: Props) {
  useEffect(() => {
    if (stage === 'letter') {
      playClip(CLIP.letter);
      return;
    }
    sideCannons();
    const t = window.setTimeout(() => {
      onStageChange('letter');
      burst(true);
    }, 10000);
    return () => clearTimeout(t);
  }, [stage, onStageChange]);

  return (
    <motion.div
      className="room"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{ justifyContent: 'flex-start', overflowY: 'auto', paddingTop: 72 }}
    >
      <p className="kicker">7 / 7</p>
      <h2>{stage === 'receipt' ? 'What you unlocked' : 'A letter for you'}</h2>

      {stage === 'receipt' ? (
        <motion.div
          className="receipt"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55 }}
        >
          <div className="shop-name">FOR Farish</div>
          <p className="receipt-meta">from Saman · 22.12.2026</p>
          <div className="receipt-rule" />

          <div className="receipt-row">
            <span>you’re priceless</span>
            <span>✓</span>
          </div>
          <div className="receipt-row">
            <span>we met on Instagram</span>
            <span>✓</span>
          </div>
          <div className="receipt-row">
            <span>1 + 1 = 11</span>
            <span>✓</span>
          </div>
          <div className="receipt-row">
            <span>my name is saman</span>
            <span>✓</span>
          </div>
          <div className="receipt-row">
            <span>long distance, still us</span>
            <span>✓</span>
          </div>
          <div className="receipt-row">
            <span>three little notes</span>
            <span>✓</span>
          </div>
          <div className="receipt-row">
            <span>one short film</span>
            <span>✓</span>
          </div>

          <div className="receipt-rule" />
          <div className="line">
            <span>TOTAL</span>
            <span>just you</span>
          </div>
          <p className="receipt-foot">No money. No returns. I’m staying. We thugging. </p>
        </motion.div>
      ) : (
        <>
          <motion.article
            className="letter"
            initial={{ y: 24, opacity: 0, rotate: -1 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
          >
            <p>Farish,</p>
            {LETTER_PARAS.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="sign">Saman</p>
            <p className="sign-note">written by saman not a fucking dumb ai</p>
          </motion.article>

          <div style={{ display: 'grid', gap: 10, marginTop: 8 }}>
            {onContinue && (
              <button type="button" className="primary-btn" onClick={onContinue}>
                Watch the film →
              </button>
            )}
            <button type="button" className="ghost-btn" onClick={() => void downloadKeepsakePng()}>
              Save for memories
            </button>
            <button type="button" className="ghost-btn" onClick={() => sideCannons()}>
              More confetti
            </button>
            {onReplay && (
              <button type="button" className="ghost-btn" onClick={onReplay}>
                Replay
              </button>
            )}
            {onRestart && (
              <button type="button" className="ghost-btn" onClick={onRestart}>
                Start over
              </button>
            )}
          </div>
        </>
      )}
    </motion.div>
  );
}
