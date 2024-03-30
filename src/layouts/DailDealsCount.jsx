import styles from "../styles/DailDeals.module.css";
import React, { useEffect, useRef, useState } from "react";

const DailDealsCount = ({ highlight, tittle }) => {


    const calculateTimeLeft = () => {
        const now = new Date();
        const midnight = new Date(now);
        midnight.setHours(24, 0, 0, 0); // Set time to next midnight
        const difference = midnight - now;
        let timeLeft = {};
    
        if (difference > 0) {
          timeLeft = {
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / (1000 * 60)) % 60),
            seconds: Math.floor((difference / 1000) % 60),
          };
        } else {
          // If difference is negative, set time left to 0
          timeLeft = { hours: 0, minutes: 0, seconds: 0 };
        }
    
        return timeLeft;
      };
    
      const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
    
      useEffect(() => {
        const timer = setInterval(() => {
          setTimeLeft(calculateTimeLeft());
        }, 1000);
    
        return () => clearInterval(timer);
      }, []); // Only run once on mount
    

  return (
    <div >
        <h2>
        {tittle} <span className={styles.under_line}>{`${highlight}`}</span>
      </h2>
     
        <div className={styles.dailycount}>
<img src="https://www.boat-lifestyle.com/cdn/shop/files/Strip_Web_copy_f885e21a-8a07-4edb-a29f-83389f1783d5_1400x.png?v=1709533317" alt="" />
<div className={styles.time}>
      <span>{timeLeft.hours.toString().padStart(2, '0')}:</span>
      <span>{timeLeft.minutes.toString().padStart(2, '0')}:</span>
      <span>{timeLeft.seconds.toString().padStart(2, '0')}</span>
    </div>
        </div>
        
    </div>
  )
}

export default DailDealsCount