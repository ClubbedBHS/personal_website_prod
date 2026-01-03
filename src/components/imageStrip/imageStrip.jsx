import React, { useEffect, useRef } from 'react';
import styles from './ImageStrip.module.less';
import Navbar from '../navbar/navbar';

const ImageStrip = ({ stripNumber, totalStrips, onExploreClick, shouldSlideOut }) => {
  const stripRef = useRef(null);
  
  const images = [
    require('../images/1.png'),
    require('../images/5.png'),
    require('../images/1.png'),
    require('../images/6.png'),
  ];

  const isMiddleStrip = stripNumber === 3;

  const handleImageClick = (img, index) => {
    const originalIndex = index % images.length;
    if (images[originalIndex].includes('1.png')) {
      window.open('https://illinois.edu/', '_blank');
    } else if (images[originalIndex].includes('5.png') || 
               images[originalIndex].includes('6.png')) {
      onExploreClick();
    }
  };

  // ------------
  // animation
  // ------------
  useEffect(() => {
    if (isMiddleStrip || shouldSlideOut) {
      return;
    }

    const strip = stripRef.current;
    let animationId;
    let startTime = null;
    const duration = 15000; // time in ms
    const travelDistance = 500;

    // Initial centering
    strip.style.left = `${- stripNumber * 10 - 40}%`;
    strip.style.transform = 'translateX(-50%)';

    // Determine initial direction based on strip number
    const initialDirection = stripNumber % 2 === 1 ? -1 : 1;
    
    // Ease in-out function
    const easeInOut = (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const cycleTime = duration * 2; // Round trip total time
      const progress = (elapsed % cycleTime) / cycleTime; // 0-1

      let position;
      if (progress < 0.5) {
        // Outbound journey: 0 -> 1
        const phaseProgress = progress * 2;
        position = initialDirection * easeInOut(phaseProgress) * travelDistance;
      } else {
        // Return journey: 1 -> 0
        const phaseProgress = (progress - 0.5) * 2;
        position = initialDirection * (1 - easeInOut(phaseProgress)) * travelDistance;
      }

      strip.style.transform = `translateX(${position}px)`;
      animationId = requestAnimationFrame(animate);
    };


    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [stripNumber]);

  const imageSequence = [...images, ...images, ...images, ...images, ...images, ...images, ...images];

  // ---------
  // Output
  // ---------
  if (isMiddleStrip && !shouldSlideOut){
    return (
      <div className={styles.middleStrip}>
        <div className={styles.title} onClick={onExploreClick}>
          <p> Explore -&gt;</p>
        </div>

      </div>
    )
  }

  if (isMiddleStrip && shouldSlideOut) {
    return (
      <div>
      <div className={styles.middleStrip_fake}>
      </div>
      <div className={styles.middleStrip_out}>
        <Navbar />
      </div>
      </div>
    )
  }

  else if (shouldSlideOut) {
    return (
      <>
      <div className={styles.stripContainer}>
      <div className={styles.strip_out} ref={stripRef}>
        {imageSequence.map((img, index) => {
          return (
            <div key={index} className={styles.imageWrapper}>
              <img 
                src={img} 
                alt={`Strip ${stripNumber} - ${index + 1}`}
              />
            </div>)
        })}
      </div>
    </div>
    </>
    )
  }

  else return (
    <div className={`${styles.stripContainer} ${shouldSlideOut ? styles.slideOut : ''}`}>
      <div className={styles.strip} ref={stripRef}>
        {imageSequence.map((img, index) => {
          return (
            <div key={index} className={styles.imageWrapper} onClick={() => handleImageClick(img, index)}>
              <img 
                src={img} 
                alt={`Strip ${stripNumber} - ${index + 1}`}
              />
            </div>)
        })}
      </div>
    </div>
  );
};

export default ImageStrip;