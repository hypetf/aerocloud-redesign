import React from "react";
import styles from "./Awards.module.css";

export default function Awards() {
  return (
    <div className={`section-full fade-up ${styles.awardsStrip}`}>
      <div className={styles.awardsInner}>
        <span className="section-tag">Recognition</span>
        <h2 className="section-title" className={styles.titleConstrain}>
          Award-winning
          <br />
          airport technology
        </h2>
        <div className={styles.awardsGrid}>
          <div className={styles.awardItem}>
            <div className={styles.awardTitle}>
              Largest Award — Global Innovation
            </div>
            <div className={styles.awardBody}>
              Airport Technology Innovation Awards
            </div>
          </div>
          <div className={styles.awardItem}>
            <div className={styles.awardTitle}>
              Northern Star Commercial Success
            </div>
            <div className={styles.awardBody}>
              Tech Company of the Year — Silver
            </div>
          </div>
          <div className={styles.awardItem}>
            <div className={styles.awardTitle}>
              Best Use of Technology in Aviation
            </div>
            <div className={styles.awardBody}>Best Business of the Year</div>
          </div>
          <div className={styles.awardItem}>
            <div className={styles.awardTitle}>
              Most Innovative Airport Technology
            </div>
            <div className={styles.awardBody}>
              Aviation Week Network Laureates
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
