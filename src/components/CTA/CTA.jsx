import React from 'react';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <div className={`section-full ${styles.ctaSection}`}>
      <div className={styles.ctaInner}>
        <div className={styles.ctaLeft}>
          <div>
            <h2 className={`section-title ${styles.titleLight} ${styles.titleConstrain}`}>
              Ready to modernise
              <br />
              your airport?
            </h2>
            <p
              className={`section-body ${styles.subtextLight}`}
            >
              Get airports from Frankfurt to Florida trusting all of AeroCloud. Talk with our team
              and take the first step toward smarter operations.
            </p>
          </div>
          <div className={styles.buttonGroup}>
            <a
              href="#"
              className={`btn btn-primary ${styles.btnLarge}`}
            >
              Get in touch
            </a>
            <a
              href="#"
              className="btn"
              style={{
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'rgba(255,255,255,0.6)',
                fontSize: '14px',
                padding: '13px 28px'
              }}
            >
              View case studies →
            </a>
          </div>
        </div>
        <div className={styles.ctaRight}>
          <div className={styles.ctaRightLabel}>Quick links</div>
          <div className={styles.ctaActions}>
            <a href="#" className={`btn ${styles.btnWhite}`}>
              <span>Airport Operations System</span>
              <span>→</span>
            </a>
            <a href="#" className={`btn ${styles.btnGhostWhite}`}>
              <span>Passenger Processing</span>
              <span>→</span>
            </a>
            <a href="#" className={`btn ${styles.btnGhostWhite}`}>
              <span>AeroCloud Optic</span>
              <span>→</span>
            </a>
            <a href="#" className={`btn ${styles.btnGhostWhite}`}>
              <span>Request a demo</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
