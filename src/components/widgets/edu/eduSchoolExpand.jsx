import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom'; // Import Link component for routing
import styles from './eduSchoolExpand.module.less';

const EducationDetailModal = ({ education, onClose }) => {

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

  return education ? createPortal(
    <>
      <div className={styles.modalBackdrop} onClick={onClose} />
      <div className={styles.modalContent}>
        <div className={styles.buttonContainer}>
          <button className={styles.closeButton} onClick={onClose}>
            &times;
          </button>
            <Link to={'/education'} className={styles.educationButton}>
              All Education -&gt;
            </Link>
        </div>
        <div className={styles.educationCard}>
          <div className={styles.cardImageContainer}>
            <img
              src={education.image}
              alt={education.school}
              className={styles.schoolLogo}
            />
          </div>
          <div className={styles.cardContent}>
            <h2 className={styles.schoolName}>{education.school}</h2>
            <p className={styles.educationPeriod}>{education.period}</p>
            <p className={styles.major}>{education.major}</p>
            <p className={styles.gpa}>{education.gpa}</p>

            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Major Courses</h3>
              <ul className={styles.courseList}>
                {education.courses.map((course, index) => (
                  <li key={index}>{course}</li>
                ))}
              </ul>
            </div>

            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Achievements</h3>
              <ul className={styles.achievementList}>
                {education.achievements.map((item, index) => (
                  <li key={index}>{item}</li>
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

export default EducationDetailModal;