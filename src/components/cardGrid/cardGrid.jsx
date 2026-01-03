import styles from './cardGrid.module.less';

const CardGrid = ({ 
  children, 
  columns = 4, // default
  spacing = '24px' 
}) => {
  return (
    <div 
      className={styles.cardGrid}
      style={{
        '--columns': columns,
        '--spacing': spacing
      }}
    >
      {children}
    </div>
  );
};

export default CardGrid;