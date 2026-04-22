import React, { useState, useEffect } from "react";
import styles from "./Consent.module.css";

const Consent = () => {
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [showCookieNotice, setShowCookieNotice] = useState(false);

  useEffect(() => {
    const disclaimerChecked = getCookie("disclaimer_checked");
    if (!disclaimerChecked || disclaimerChecked === "false") {
      setShowDisclaimer(true);
    }

    const cookiesAcknowledged = getCookie("cookies_acknowledged");
    if (!cookiesAcknowledged || cookiesAcknowledged === "false") {
      setShowCookieNotice(true);
    }
  }, []);

  const setCookie = (name, value, days) => {
    let expires = "";
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
      expires = "; expires=" + date.toUTCString();
    }
    document.cookie =
      name + "=" + (value || "") + expires + "; path=/; SameSite=Lax";
  };

  function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(";");
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === " ") c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  }

  const handleDisclaimerConfirm = () => {
    setCookie("disclaimer_checked", "true", 365);
    setShowDisclaimer(false);
  };

  const handleCookieConfirm = () => {
    setCookie("cookies_acknowledged", "true", 365);
    setShowCookieNotice(false);
  };

  if (!showDisclaimer && !showCookieNotice) return null;

  return (
    <>
      {showDisclaimer && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <div className={styles.icon}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 8V12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 16H12.01"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>Redesign Concept</h3>
            <p>
              This is an unofficial redesign concept created for demonstration
              purposes only. I am not affiliated with AeroCloud, and this site
              is not intended to represent or imitate the official brand. All
              rights belong to AeroCloud.
            </p>
            <button
              onClick={handleDisclaimerConfirm}
              className={styles.btnPrimary}
            >
              I Understand
            </button>
          </div>
        </div>
      )}

      {showCookieNotice && (
        <div className={styles.cookieSticky}>
          <div className={styles.cookieContent}>
            <div className={styles.cookieText}>
              <span className={styles.cookieDot}></span>
              <p>
                This website makes use of cookies to enhance your experience.
              </p>
            </div>
            <div className={styles.cookieActions}>
              <button
                onClick={handleCookieConfirm}
                className={styles.cookieBtn}
              >
                Got it
              </button>
              <button
                onClick={handleCookieConfirm}
                className={styles.cookieClose}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.5 3.5L3.5 10.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M3.5 3.5L10.5 10.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Consent;
