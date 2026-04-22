import React from "react";
import styles from "./DashboardMockup.module.css";

export default function DashboardMockup() {
  return (
    <section className={`section-wrapper fade-up ${styles.sectionNoTop}`}>
      <div className={styles.dashboardMockup}>
        <div className={styles.mockupBar}>
          <div
            className={styles.mockupDot}
            className={`${styles.mockupDot} ${styles.dotRed}`}
          ></div>
          <div
            className={styles.mockupDot}
            className={`${styles.mockupDot} ${styles.dotYellow}`}
          ></div>
          <div
            className={styles.mockupDot}
            className={`${styles.mockupDot} ${styles.dotGreen}`}
          ></div>
          <span className={styles.mockupTitle}>
            Live Operations — Manchester Airport
          </span>
        </div>
        <div className={styles.mockupBody}>
          <div className={styles.mockupStatsRow}>
            <div className={styles.mockupStatBox}>
              <div className={styles.mstatNum}>847</div>
              <div className={styles.mstatLabel}>Flights Today</div>
            </div>
            <div className={styles.mockupStatBox}>
              <div className={styles.mstatNum}>94%</div>
              <div className={styles.mstatLabel}>On-Time Rate</div>
            </div>
            <div className={styles.mockupStatBox}>
              <div className={styles.mstatNum}>4.1K</div>
              <div className={styles.mstatLabel}>Pax / Hr</div>
            </div>
          </div>
          <div className={styles.mockupFlights}>
            <div className={styles.mockupFlightRow}>
              <span className={styles.flightDest}>LHR — London Heathrow</span>
              <span className={styles.flightTime}>06:45</span>
              <span className={styles.flightStatusOn}>On Time</span>
            </div>
            <div className={styles.mockupFlightRow}>
              <span className={styles.flightDest}>AMS — Amsterdam</span>
              <span className={styles.flightTime}>07:10</span>
              <span className={styles.flightStatusDelay}>+12 min</span>
            </div>
            <div className={styles.mockupFlightRow}>
              <span className={styles.flightDest}>DXB — Dubai Intl</span>
              <span className={styles.flightTime}>07:35</span>
              <span className={styles.flightStatusOn}>On Time</span>
            </div>
            <div className={styles.mockupFlightRow}>
              <span className={styles.flightDest}>JFK — New York</span>
              <span className={styles.flightTime}>08:00</span>
              <span className={styles.flightStatusOn}>Boarding</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
