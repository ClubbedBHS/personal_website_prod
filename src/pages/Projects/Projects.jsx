import React from 'react';
import styles from './Projects.module.less';
import projData from '../../data/projData';

const Projects = () => {

  return (
    <div className={styles.projectPage}>
      <div className={styles.contentWrapper}>
        <h1 className={styles.pageTitle}>Projects</h1>
        
        <div className={styles.cardsColumn}>
          {projData.map(item => (
            <div key={item.id} className={styles.card}>
              <div className={styles.cardImageContainer}>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className={styles.logo}
                />
              </div>
              <div className={styles.cardContent}>

                {item.link ? (
                  <a 
                    href={item.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {item.title}
                  </a>
                ) : (
                  <p className={styles.name}>{item.title}</p>
                )}

                  <div className={styles.section}>
                    <p className={styles.institute}> {item.institute}</p>
                    <div className={styles.tags}>
                       
                      {item.tag.map(tag => (
                        <span key={tag} className={styles.tag}>{tag}</span>
                      ))}
                    <hr />
                    <div className={styles.descrip}>{item.description}</div>
                  </div>
                
                
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

};

export default Projects;