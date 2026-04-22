import React from "react";
import styles from "./PassengerProcessing.module.css";

export default function PassengerProcessing() {
  return (
    <section className={`section-wrapper ${styles.sectionPadding}`}>
      <div className={`${styles.split} ${styles.splitReverse} fade-up`}>
        <div className={styles.splitContent}>
          <span className="section-tag">Passenger Processing</span>
          <h2 className="section-title">
            Passenger processing,
            <br />
            reinvented
          </h2>
          <p className="section-body">
            AeroCloud's Common Use CUPPS and self-service CUSS solutions help
            airports move passengers faster — from arrival to boarding with
            minimal friction and zero paper.
          </p>
          <ul className={styles.featureList}>
            <li>Common Use eDesktop for shared check-in infrastructure</li>
            <li>Departure Control System with airline integration</li>
            <li>Self-service kiosks and bag drop solutions</li>
            <li>Security scanning and eScan validation</li>
          </ul>
          <div className={styles.actionGroup}>
            <a href="#" className="btn btn-primary">
              Explore Processing
            </a>
          </div>
        </div>
        <div className={styles.splitVisual}>
          <img
            src="/assets/passenger-kiosk.png"
            alt="Passenger Processing Kiosk"
          />
          <div className={`${styles.glassCard} ${styles.glassCardSm}`}>
            <div className={styles.glassCardLabel}>Queue Wait Time</div>
            <div className={styles.glassCardVal}>
              2.4
              <span className={styles.navLabel}>min</span>
            </div>
            <div className={styles.glassCardSub}>
              T2 Security — avg. vs 14min industry
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
