import styles from './card.module.less';
import React from 'react';

const Card = React.forwardRef(({ children, className = '', isWide = false }, ref) => {
  return (
    <div ref={ref} className={`${styles.card} ${className} ${
        isWide ? styles.wideCard : '' }`}>
        {children}
      </div>
  );
});

export default Card;