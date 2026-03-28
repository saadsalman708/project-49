import React from 'react'
import {Bookmark} from 'lucide-react'
import styles from '../card/card.module.css'

function Card({job}) {    
    
  return (
    <div className={styles.cardBody}>
        <div className={styles.cardTop}>
            <div className={styles.cardImg}>
                <img src={job.brandLogo} alt={job.name} />
            </div>
            <button>Save<Bookmark size={16} /></button>
        </div>
        <div className={styles.cardCenter}>
            <div className={styles.compTime}>
                <h4>{job.name}</h4>
                <span>{job.datePosted}</span>
            </div>
            <h3>{job.post}</h3>
            <div className={styles.tags}>
                <span>{job.tag1}</span>
                <span>{job.tag2}</span>
            </div>
        </div>
        <div className={styles.cardBottom}>
            <div>
                <h4>{job.pay}</h4>
                <span>{job.location}</span>
            </div>
            <button>Apply now</button>
        </div>
    </div>
  )
}

export default Card
