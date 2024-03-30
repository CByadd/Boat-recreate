import React from 'react'
import styles from "../styles/CategorySlider.module.css";
const Benefits = () => {
  return (
    <div className={styles.bcon}>
       <div className={styles.b1}>
       <img src="https://www.boat-lifestyle.com/cdn/shop/files/Group_334305_small.svg?v=1682336123" alt="" srcset="" />
       <p><a>1 year </a>Warranty</p>
       </div>
       <div className={styles.b1}>
       <img src="https://www.boat-lifestyle.com/cdn/shop/files/Group_334304_small.svg?v=1682336123" alt="" srcset="" />
       <p><a>7 Day </a>Replacement</p>
       </div>
       <div className={styles.b1}>
       <img src="https://www.boat-lifestyle.com/cdn/shop/files/Group_334303_small.svg?v=1682336123" alt="" srcset="" />
       <p><a>Free </a>Shipping</p>
       </div>
       <div className={styles.b1}>
       <img src="https://www.boat-lifestyle.com/cdn/shop/files/Group_334302_small.svg?v=1682336123" alt="" srcset="" />
       <p><a>GST</a> billing</p>
       </div>
       
    </div>
  )
}

export default Benefits