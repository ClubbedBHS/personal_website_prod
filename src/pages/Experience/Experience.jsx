import React from 'react';
import styles from './Experience.module.less';
import ExpData from '../../data/expData';


const Experience = () => {
  return (
    <div className={styles.educationPage}>
      <div className={styles.contentWrapper}>
        <h1 className={styles.pageTitle}>Experience</h1>
        
        <div className={styles.cardsColumn}>
          {ExpData.map(item => (
            <div key={item.id} className={styles.educationCard}>
              <div className={styles.cardImageContainer}>
                <img 
                  src={item.image} 
                  alt={item.position} 
                  className={styles.schoolLogo}
                />
              </div>
              <div className={styles.cardContent}>
                <h2 className={styles.schoolName}>{item.position}</h2>
                <p className={styles.educationPeriod}>{item.period}</p>
                {/* <p className={styles.major}>{item.company}</p> */}

                {item.link ? (
                  <a 
                    href={item.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={styles.companyLink}
                  >
                    {item.company}
                  </a>
                ) : (
                  <p className={styles.major}>{item.company}</p>
                )}

                <div className={styles.section}>
                  {/* <h3 className={styles.sectionTitle}>Experience & Achievements</h3> */}
                  <hr></hr>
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

export default Experience;