import React from "react";
import styles from "./AOS.module.css";

export default function AOS() {
  return (
    <section className={`section-wrapper ${styles.sectionNoTop}`}>
      <div className={`${styles.split} fade-up`}>
        <div className={styles.splitVisual}>
          <img src="/assets/aos-visual.png" alt="Airport Operations System" />
          <div className={`${styles.glassCard} ${styles.glassCardSm}`}>
            <div className={styles.glassCardLabel}>
              <span className={styles.glassDot}></span>Live Operations
            </div>
            <div className={styles.glassCardVal}>94%</div>
            <div className={styles.glassCardSub}>
              On-time performance · Manchester
            </div>
          </div>
        </div>

        <div className={styles.splitContent}>
          <span className="section-tag">Airport Operations System</span>
          <h2 className="section-title">
            Real-time control from
            <br />a single platform
          </h2>
          <p className="section-body">
            AeroCloud's AOS brings every part of airport management into one
            cloud-based hub. Powered by AI and machine learning, it gives
            operations, IT, and commercial teams the visibility they've never
            had before.
          </p>
          <ul className={styles.featureList}>
            <li>Flight Management System with predictive delay forecasting</li>
            <li>Gate Management with automated conflict resolution</li>
            <li>Flight Information Displays synced in real-time</li>
            <li>Inspection Management with digital checklists</li>
            <li>Asset tracking and maintenance scheduling</li>
          </ul>
          <div className={styles.actionGroup}>
            <a href="#" className="btn btn-primary">
              Learn more
            </a>
            <a href="#" className="btn btn-outline">
              View all features
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
