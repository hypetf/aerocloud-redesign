import React, { useState, useEffect } from "react";
import styles from "./Nav.module.css";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <nav className={styles.nav}>
      <a href="/" className={styles.navLogo}>
        <div className={styles.navLogoContainer}>
          <img src="/assets/logo.png" alt="AeroCloud Logo" />
        </div>
      </a>
      <ul className={`${styles.navLinks} ${isOpen ? styles.navActive : ""}`}>
        <li>
          <a href="#" onClick={() => setIsOpen(false)}>
            Solutions
          </a>
        </li>
        <li>
          <a href="#" onClick={() => setIsOpen(false)}>
            Products
          </a>
        </li>
        <li>
          <a href="#" onClick={() => setIsOpen(false)}>
            Airports
          </a>
        </li>
        <li>
          <a href="#" onClick={() => setIsOpen(false)}>
            About
          </a>
        </li>
        <li>
          <a href="#" onClick={() => setIsOpen(false)}>
            Support
          </a>
        </li>
        <li className={styles.mobileActions}>
          <a
            href="#"
            className="btn btn-outline"
            onClick={() => setIsOpen(false)}
          >
            Log in
          </a>
          <a
            href="#"
            className="btn btn-primary"
            onClick={() => setIsOpen(false)}
          >
            Get in touch
          </a>
        </li>
      </ul>

      <div className={styles.navCta}>
        <a href="#" className="btn btn-outline">
          Log in
        </a>
        <a href="#" className="btn btn-primary">
          Get in touch
        </a>
      </div>

      <button
        className={`${styles.hamburger} ${isOpen ? styles.hamburgerActive : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}
