import React from 'react';
import styles from './Education.module.less';
import educationData from '../../data/educationData';

// data


const Education = () => {
  return (
    <div className={styles.educationPage}>
      <div className={styles.contentWrapper}>
        <h1 className={styles.pageTitle}>Education</h1>
        
        <div className={styles.cardsColumn}>
          {educationData.map(item => (
            <div key={item.id} className={styles.educationCard}>
              <div className={styles.cardImageContainer}>
                <img 
                  src={item.image} 
                  alt={item.school} 
                  className={styles.schoolLogo}
                />
              </div>
              <div className={styles.cardContent}>
                <h2 className={styles.schoolName}>{item.school}</h2>
                <p className={styles.educationPeriod}>{item.period}</p>
                <p className={styles.major}>{item.major}</p>
                <p className={styles.gpa}>{item.gpa}</p>
                
                <div className={styles.section}>
                  <h3 className={styles.sectionTitle}>Major Courses</h3>
                  <ul className={styles.courseList}>
                    {item.courses.map((course, index) => (
                      <li key={index} className={styles.courseItem}>{course}</li>
                    ))}
                  </ul>
                </div>
                
                <div className={styles.section}>
                  <h3 className={styles.sectionTitle}>Experience & Achievements</h3>
                  <ul className={styles.achievementList}>
                    {item.achievements.map((achievement, index) => (
                      <li key={index} className={styles.achievementItem}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;