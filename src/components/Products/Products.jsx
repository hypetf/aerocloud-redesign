import React from 'react';
import styles from './Products.module.css';

export default function Products() {
  return (
    <div className={`section-full ${styles.productsSection}`}>
      <div className={styles.productsInner}>
        <span className={`section-tag ${styles.tagLight}`}>
          Products
        </span>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '32px',
            flexWrap: 'wrap'
          }}
        >
          <h2 className={`section-title ${styles.titleLight}`}>
            Ten products.
            <br />
            One ecosystem.
          </h2>
          <p
            className="section-body"
            style={{ marginBottom: '4px', color: 'rgba(255,255,255,0.5)' }}
          >
            Pick exactly the tools your airport needs. Add more as you grow. No licence fees, no
            user limits.
          </p>
        </div>
        <div className={styles.productsGrid}>
          <div className={styles.productTile}>
            <div className={styles.productTileIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              </svg>
            </div>
            <h4>Flight Management</h4>
          </div>
          <div className={styles.productTile}>
            <div className={styles.productTileIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8m-4-4v4" />
              </svg>
            </div>
            <h4>Flight Information Displays</h4>
          </div>
          <div className={styles.productTile}>
            <div className={styles.productTileIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <h4>Gate Management</h4>
          </div>
          <div className={styles.productTile}>
            <div className={styles.productTileIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <h4>Inspection Management</h4>
          </div>
          <div className={styles.productTile}>
            <div className={styles.productTileIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <h4>Asset Management</h4>
          </div>
          <div className={styles.productTile}>
            <div className={styles.productTileIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87m-4-12a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h4>Common Use eDesktop</h4>
          </div>
          <div className={styles.productTile}>
            <div className={styles.productTileIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h4>Departure Control System</h4>
          </div>
          <div className={styles.productTile}>
            <div className={styles.productTileIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
              </svg>
            </div>
            <h4>Self-Service Solutions</h4>
          </div>
          <div className={styles.productTile}>
            <div className={styles.productTileIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <h4>AeroCloud Optic</h4>
          </div>
          <div className={styles.productTile}>
            <div className={styles.productTileIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <h4>Security Scanning</h4>
          </div>
        </div>
      </div>
    </div>
  );
}
