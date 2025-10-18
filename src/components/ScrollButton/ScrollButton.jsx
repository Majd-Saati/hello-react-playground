import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import useScrollDirection from '../../hooks/useScrollDirection';
import styles from './ScrollButton.module.css';

const ScrollButton = () => {
  const { scrollDirection, showButton, isAtBottom, scrollToTop, scrollToBottom } = useScrollDirection();
  
  const handleClick = () => {
    if (scrollDirection === 'down' && !isAtBottom) {
      scrollToBottom();
    } else {
      scrollToTop();
    }
  };

  const showUpArrow = scrollDirection === 'up' || isAtBottom;

  return (
    <button
      onClick={handleClick}
      className={`${styles.scrollButton} ${showButton ? styles.show : ''}`}
      aria-label={showUpArrow ? 'Scroll to top' : 'Scroll to bottom'}
    >
      <div className={styles.iconWrapper}>
        {showUpArrow ? (
          <ArrowUp size={24} strokeWidth={2.5} />
        ) : (
          <ArrowDown size={24} strokeWidth={2.5} />
        )}
      </div>
    </button>
  );
};

export default ScrollButton;
