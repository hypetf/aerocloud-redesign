import React from "react";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <div className={styles.hero}>
      <div className={styles.heroBg}>
        <video
          src="/assets/Homepage-Video.mp4"
          autoPlay
          muted
          loop
          playsInline
          className={styles.heroBgImg}
        />
        <div className={styles.heroBgOverlay}></div>
      </div>

      <div className={styles.heroInner}>
        <div className={styles.heroTag}>Cloud-Native Airport Management</div>
        <h1 className={styles.heroTitle}>
          Reinventing
          <br />
          Airport <em>Operations</em>
        </h1>
        <p className={styles.heroSub}>
          Smart, cloud-based software that cuts queues, streamlines processes,
          and makes every journey — from staff to passenger — run smoother.
        </p>
        <div className={styles.heroActions}>
          <a href="#" className={`btn ${styles.btnPrimary}`}>
            Get in touch
          </a>
          <a href="#" className={`btn ${styles.btnGhost}`}>
            Explore solutions →
          </a>
        </div>
      </div>

      <div className={styles.statsStrip}>
        <div className={styles.statsInner}>
          <div className={styles.statItem}>
            <div className={styles.statNum}>70M+</div>
            <div className={styles.statLabel}>Passengers Tracked Annually</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNum}>600+</div>
            <div className={styles.statLabel}>Flights Managed Daily</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNum}>17M+</div>
            <div className={styles.statLabel}>Passengers Processed</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNum}>24/7</div>
            <div className={styles.statLabel}>Expert Support</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNum}>5×</div>
            <div className={styles.statLabel}>Award Winner</div>
          </div>
        </div>
      </div>
    </div>
  );
}
