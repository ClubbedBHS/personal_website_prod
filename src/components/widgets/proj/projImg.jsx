import styles from './projImg.module.less';
import React, { useState } from 'react';
import { Link } from 'react-router-dom'; 

const ProjectImageWidget = ({ project }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const [showModal, setShowModal] = useState(false);  

  if (!project) return null;

  return (
    <>
      <div 
        className={styles.summaryCard} 
        onClick={() => setShowModal(true)}
      >
        <div className={styles.projTitle}>{project.title}</div>

        <img 
          src={project.image} 
          alt={project.title} 
          className={styles.logo}
        />

        <Link to={'/projects'} className={styles.projectButton}>
          All Projects -&gt;
        </Link>
      </div>

    </>
  );
};

export default ProjectImageWidget;