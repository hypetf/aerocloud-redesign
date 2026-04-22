import React from "react";
import styles from "./Clients.module.css";

import img3 from "../../assets/airports/image 3.png";
import img4 from "../../assets/airports/image 4.png";
import img5 from "../../assets/airports/image 5.png";
import img6 from "../../assets/airports/image 6.png";
import img7 from "../../assets/airports/image 7.png";
import img8 from "../../assets/airports/image 8.png";
import img9 from "../../assets/airports/image 9.png";

const airportLogos = [img3, img4, img5, img6, img7, img8, img9];

export default function Clients() {
  return (
    <div className={`section-full ${styles.clients}`}>
      <div className={styles.clientsInner}>
        <div className={styles.clientsLabel}>Trusted by</div>
        <div className={styles.clientsLogos}>
          {airportLogos.map((logo, index) => (
            <div key={index} className={styles.logoWrapper}>
              <img
                src={logo}
                alt={`Airport ${index + 3}`}
                className={styles.airportLogoImg}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
