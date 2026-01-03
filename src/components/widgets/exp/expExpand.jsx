import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import styles from './expExpand.module.less';

const ExperienceDetailModal = ({ experience, onClose }) => {
  // close when escape key is pressed
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // unload listener
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return experience ? createPortal(
    <>
      <div className={styles.modalBackdrop} onClick={onClose} />
      <div className={styles.modalContent}>
        <div className={styles.buttonContainer}>
          <button className={styles.closeButton} onClick={onClose}>
            &times;
          </button>
          <Link to={'/experience'} className={styles.educationButton}>
            All Experiences -&gt;
          </Link>
        </div>
        <div className={styles.educationCard}>
          <div className={styles.cardImageContainer}>
            <img
              src={experience.image}
              alt={experience.position}
              className={styles.schoolLogo}
            />
          </div>
          <div className={styles.cardContent}>
            <h2 className={styles.schoolName}>{experience.position}</h2>
            <p className={styles.educationPeriod}>{experience.period}</p>
            {experience.link ? (
              <a 
                href={experience.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.major}
              >
                {experience.company}
                <br />
              </a>
              
            ) : (
              <p className={styles.companyUnlinked}>{experience.company}</p>
            )}
            
            <br />

            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Achievements</h3>
              <ul className={styles.achievementList}>
                {experience.achievements.map((item, index) => (
                  <li key={index}>{item} <br /> <br /> </li>
                  
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>,
    document.body
  ) : null;
};

export default ExperienceDetailModal;