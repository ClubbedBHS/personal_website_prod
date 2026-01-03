import EducationDetailModal from './eduSchoolExpand';
import styles from './eduSchool.module.less';
import React, { useState } from 'react';

const EducationSummary = ({ education }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const [showModal, setShowModal] = useState(false);  

  if (!education) return null;

  return (
    <>

      <div 
        className={styles.summaryCard} 
        onClick={() => setShowModal(true)}
      >
        <div className={styles.header}>
          <img
            src={education.smallLogo}
            alt={education.schoolName}
            className={styles.logo}
          />
          <div>
            <h3 className={styles.school}>{education.school}</h3>
          </div>
        </div>
        <p className={styles.major}>{education.major}</p>
        <div className={styles.meta}>
          <span>{education.period}</span>
          <span>{education.gpa}</span>
        </div>
      </div>

      {showModal && (
        <EducationDetailModal 
          education={education}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
};

export default EducationSummary;