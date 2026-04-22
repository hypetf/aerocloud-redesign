import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <a href="/" className={styles.footerBrandLogo}>
              <div className={styles.footerBrandLogoContainer}>
                <img
                  src="/assets/logo.png"
                  alt="AeroCloud Logo"
                  className={styles.footerLogoImg}
                />
              </div>
            </a>
            <p>
              Cloud-native airport management software. Serving airports across
              the US and Europe.
            </p>
          </div>
          <div className={styles.footerCol}>
            <h5>Solutions</h5>
            <ul>
              <li>
                <a href="#">Airport Operations System</a>
              </li>
              <li>
                <a href="#">Passenger Processing</a>
              </li>
              <li>
                <a href="#">Passenger Flow Monitoring</a>
              </li>
              <li>
                <a href="#">AeroCloud Optic</a>
              </li>
            </ul>
          </div>
          <div className={styles.footerCol}>
            <h5>Products</h5>
            <ul>
              <li>
                <a href="#">Flight Management</a>
              </li>
              <li>
                <a href="#">Gate Management</a>
              </li>
              <li>
                <a href="#">Flight Info Displays</a>
              </li>
              <li>
                <a href="#">Departure Control</a>
              </li>
              <li>
                <a href="#">Self-Service Solutions</a>
              </li>
            </ul>
          </div>
          <div className={styles.footerCol}>
            <h5>Company</h5>
            <ul>
              <li>
                <a href="#">About AeroCloud</a>
              </li>
              <li>
                <a href="#">Why AeroCloud</a>
              </li>
              <li>
                <a href="#">People & Culture</a>
              </li>
              <li>
                <a href="#">Resource Hub</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
            </ul>
          </div>
          <div className={styles.footerCol}>
            <h5>Support</h5>
            <ul>
              <li>
                <a href="#">Support Portal</a>
              </li>
              <li>
                <a href="#">Get in Touch</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms of Service</a>
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span className={styles.footerCopy}>
            Redesign Made by <a href="https://hypetf.dev">hypetf.dev</a>
          </span>
          <span className={styles.footerCopy}>US · UK · Europe</span>
        </div>
      </div>
    </footer>
  );
}
