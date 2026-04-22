import React from 'react';
import styles from './Airports.module.css';

export default function Airports() {
  return (
    <section className="section-wrapper">
      <div
        className="fade-up"
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '24px'
        }}
      >
        <div>
          <span className="section-tag">Airports</span>
          <h2 className="section-title">
            Airports that run
            <br />
            on AeroCloud
          </h2>
        </div>
        <a href="#" className="btn btn-outline">
          View all case studies →
        </a>
      </div>
      <div className={`${styles.airportsGrid} fade-up`}>
        <div className={styles.airportCard}>
          <div className={styles.airportCode}>FRA</div>
          <div className={styles.airportName}>Frankfurt Airport</div>
          <div className={styles.airportStat}>360°</div>
          <div className={styles.airportStatLabel}>Flow Monitoring</div>
          <span className={styles.airportTag}>AOS</span>
        </div>
        <div className={styles.airportCard}>
          <div className={styles.airportCode}>LTN</div>
          <div className={styles.airportName}>London Luton Airport</div>
          <div className={styles.airportStat}>600+</div>
          <div className={styles.airportStatLabel}>Flights Managed Daily</div>
          <span className={styles.airportTag}>Passenger Processing</span>
        </div>
        <div className={styles.airportCard}>
          <div className={styles.airportCode}>TPA</div>
          <div className={styles.airportName}>Tampa International</div>
          <div className={styles.airportStat}>100K+</div>
          <div className={styles.airportStatLabel}>Gate Assignments</div>
          <span className={styles.airportTag}>Gate Management</span>
        </div>
        <div className={styles.airportCard}>
          <div className={styles.airportCode}>SNA</div>
          <div className={styles.airportName}>John Wayne Airport</div>
          <div className={styles.airportStat}>40</div>
          <div className={styles.airportStatLabel}>Airport Destinations</div>
          <span className={styles.airportTag}>Flight Management</span>
        </div>
        <div className={styles.airportCard}>
          <div className={styles.airportCode}>LPL</div>
          <div className={styles.airportName}>Liverpool John Lennon Airport</div>
          <div className={styles.airportStat}>360°</div>
          <div className={styles.airportStatLabel}>Flow Monitoring</div>
          <span className={styles.airportTag}>Optic</span>
        </div>
        <div className={styles.airportCard}>
          <div className={styles.airportCode}>SRQ</div>
          <div className={styles.airportName}>Sarasota Bradenton Intl</div>
          <div className={styles.airportStat}>DCS</div>
          <div className={styles.airportStatLabel}>Departure Control</div>
          <span className={styles.airportTag}>Processing</span>
        </div>
      </div>
    </section>
  );
}
