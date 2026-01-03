import ExperienceDetailModal from './expExpand';
import styles from './expC.module.less';
import React, { useState } from 'react';

const ExperienceConcise = ({ experience }) => {
  const [showModal, setShowModal] = useState(false);  

  if (!experience) return null;

  return (
    <>
      <div 
        className={styles.summaryCard} 
        onClick={() => setShowModal(true)}
      >
        <div className={styles.header}>
          <img
            src={experience.image}
            alt={experience.company}
            className={styles.logo}
          />
          <h3 className={styles.company}>{experience.shortName}</h3>
        </div>
        <p className={styles.position}>{experience.position}</p>
        
        <p className={styles.period}>{experience.period}</p>
      </div>

      {showModal && (
        <ExperienceDetailModal 
          experience={experience}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
};

export default ExperienceConcise;
