import React from "react";
import styles from "./Platform.module.css";

export default function Platform() {
  return (
    <section className="section-wrapper">
      <div className="fade-up">
        <span className="section-tag">The Platform</span>
        <h2 className="section-title">
          Everything your airport needs. One platform.
        </h2>
        <p className="section-body">
          Modular, cloud-native tools built for every team — from operations and
          IT to commercial and ground handling.
        </p>
      </div>

      <div className={`${styles.platformGrid} ${styles.gridMargin}`}>
        <div className={`${styles.platformCard} fade-up fade-up-d1`}>
          <span className={styles.platformCardNum}>01</span>
          <div className={styles.platformCardIcon}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v3m0 14v3M2 12h3m14 0h3m-3.3-6.7-2.1 2.1M7.4 16.6l-2.1 2.1m0-11.4 2.1 2.1m9.2 9.2 2.1 2.1" />
            </svg>
          </div>
          <h3>Airport Operations System</h3>
          <p>
            Powered by AI and machine learning, the AOS gives every team
            real-time visibility, smarter planning, and automated workflows that
            reduce delays and improve efficiency.
          </p>
          <a href="#" className={styles.platformCardLink}>
            Explore AOS →
          </a>
        </div>

        <div className={`${styles.platformCard} fade-up fade-up-d2`}>
          <span className={styles.platformCardNum}>02</span>
          <div className={styles.platformCardIcon}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87m-4-12a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <h3>Passenger Processing Systems</h3>
          <p>
            Common Use CUPPS and CUSS solutions help airports, airlines, FBOs,
            and ground handlers move passengers faster — from arrival to
            boarding with minimal friction.
          </p>
          <a href="#" className={styles.platformCardLink}>
            Explore Processing →
          </a>
        </div>

        <div className={`${styles.platformCard} fade-up fade-up-d3`}>
          <span className={styles.platformCardNum}>03</span>
          <div className={styles.platformCardIcon}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
          <h3>Passenger Flow Monitoring</h3>
          <p>
            AeroCloud Optic — the industry's first computer-vision tracking tool
            — provides accurate real-time passenger counts from curb to gate to
            reduce bottlenecks.
          </p>
          <a href="#" className={styles.platformCardLink}>
            Explore Optic →
          </a>
        </div>

        <div className={`${styles.platformCard} fade-up ${styles.featureCard}`}>
          <span
            className={`${styles.platformCardNum} ${styles.featureCardNum}`}
          >
            04
          </span>
          <div
            className={`${styles.platformCardIcon} ${styles.featureCardIcon}`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="1.75"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18M9 21V9" />
            </svg>
          </div>
          <h3>
            One dashboard.
            <br />
            Total airport visibility.
          </h3>
          <p className={styles.featureCardText}>
            AeroCloud brings every part of airport management into a single,
            cloud-based hub. Predictive AI surfaces problems before they happen.
          </p>
          <a
            href="#"
            className={`${styles.platformCardLink} ${styles.featureCardLink}`}
          >
            Get a demo →
          </a>
        </div>
      </div>
    </section>
  );
}
