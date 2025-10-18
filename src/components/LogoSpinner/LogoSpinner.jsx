import { useState, useEffect } from 'react';
import classes from './logoSpinner.module.css';
import logo from '../../assets/images/logo_new.png';

const LogoSpinner = ({ isVisible = true }) => {
  const [shouldRender, setShouldRender] = useState(isVisible);
  
  useEffect(() => {
    if (!isVisible) {
      const timer = setTimeout(() => setShouldRender(false), 300);
      return () => clearTimeout(timer);
    } else {
      setShouldRender(true);
    }
  }, [isVisible]);

  // Prevent scrolling when loading screen is visible
  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isVisible]);

  if (!shouldRender) return null;

  return (
    <div className={`${classes['center-container']} ${!isVisible ? classes.fadeOut : ''}`}>
      <div className={classes['loader-wrapper']}>
        {/* Single rotating ring */}
        <div className={classes['ring-outer']}></div>
        
        {/* Logo */}
        <img className={classes.mylogo} src={logo} alt="Saudi Camel Federation Logo" />
        
        {/* Glow effect */}
        <div className={classes['glow-effect']}></div>
      </div>
    </div>
  );
};

export default LogoSpinner;
