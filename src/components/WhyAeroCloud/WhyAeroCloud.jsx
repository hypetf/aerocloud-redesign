import React from "react";
import styles from "./WhyAeroCloud.module.css";

export default function WhyAeroCloud() {
  return (
    <section className={`section-wrapper ${styles.sectionNoTop}`}>
      <div className="fade-up">
        <span className="section-tag">Why AeroCloud</span>
        <h2 className="section-title">
          Built for the future
          <br />
          of airport operations
        </h2>
      </div>
      <div className={`${styles.whyGrid} fade-up`}>
        <div className={styles.whyCard}>
          <span className={styles.whyCardNum}>01.01</span>
          <h3>No user limits. No licence fees.</h3>
          <p>
            Give every stakeholder the access they need with role-based
            permissions that keep information secure and workflows smooth. Pay
            only for the modules you use.
          </p>
        </div>
        <div className={styles.whyCard}>
          <span className={styles.whyCardNum}>01.02</span>
          <h3>AI-powered and predictive</h3>
          <p>
            Get actionable operational insights before problems arise, so your
            team can act — not react. Machine learning improves with every
            flight your airport runs.
          </p>
        </div>
        <div className={styles.whyCard}>
          <span className={styles.whyCardNum}>01.03</span>
          <h3>Modular and scalable</h3>
          <p>
            Start with exactly what you need today and expand as your airport
            grows. Built with confidence and zero costly re-implementation when
            priorities change.
          </p>
        </div>
        <div className={styles.whyCard}>
          <span className={styles.whyCardNum}>01.04</span>
          <h3>Available anywhere, any device</h3>
          <p>
            Cloud-native means your team can access real-time data from any
            terminal, tablet, or mobile device on any network.
          </p>
        </div>
        <div className={styles.whyCard}>
          <span className={styles.whyCardNum}>01.05</span>
          <h3>Automates manual tasks</h3>
          <p>
            From scheduling to reporting, repetitive workflows are automated so
            your team can focus on passengers, not paperwork.
          </p>
        </div>
        <div className={styles.whyCard}>
          <span className={styles.whyCardNum}>01.06</span>
          <h3>24/7 expert support</h3>
          <p>
            Round-the-clock support from people who understand airport
            operations. Local teams in the US and Europe, always on call.
          </p>
        </div>
      </div>
    </section>
  );
}
