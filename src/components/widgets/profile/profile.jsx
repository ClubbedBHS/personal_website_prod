import React from 'react';
import styles from './profile.module.less';
import profileData from '../../../data/profileData';

const ProfileWidget = () => {
  // Extract the avatar URL to apply it as a background image via inline styles
  const avatarUrl = profileData.personalInfo.avatar;

  return (
    <div className={styles.profileContainer}>
      {/* Left Section: Image background with text overlay */}
      <div 
        className={styles.profileLeft}
        style={{ backgroundImage: `url(${avatarUrl})` }}
      >
        {/* Intro text placed at the bottom of the image */}
        <div className={styles.intro}>
          <h2>{profileData.personalInfo.name}</h2>
          <p>{profileData.personalInfo.title}</p>
          <p>{profileData.personalInfo.description}</p>
        </div>
      </div>

      {/* Right Section: Social Links */}
      <div className={styles.socialLinks}>
        {profileData.socialLinks.map((link, index) => (
          <a key={index} href={link.url} target="_blank" rel="noopener noreferrer">
            {link.icon && <img src={link.icon.default || link.icon} alt={link.name} />}
            {link.name}
          </a>
        ))}
      </div>
    </div>
  );
};

export default ProfileWidget;