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

  if (!shouldRender) return null;

  return (
    <div className={`${classes['center-container']} ${!isVisible ? classes.fadeOut : ''}`}>
      <div className={classes['loader-wrapper']}>
        {/* Outer rotating ring */}
        <div className={classes['ring-outer']}></div>
        
        {/* Middle rotating ring */}
        <div className={classes['ring-middle']}></div>
        
        {/* Inner pulsing ring */}
        <div className={classes['ring-inner']}></div>
        
        {/* Logo */}
        <img className={classes.mylogo} src={logo} alt="Saudi Camel Federation Logo" />
        
        {/* Glow effect */}
        <div className={classes['glow-effect']}></div>
      </div>
    </div>
  );
};

export default LogoSpinner;
