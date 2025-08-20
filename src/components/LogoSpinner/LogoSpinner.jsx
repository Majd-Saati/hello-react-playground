import { useState, useEffect } from 'react';
import classes from './logoSpinner.module.css';
import logo from '../../assets/images/loader-logo.png';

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
      <img className={classes.mylogo} src={logo} alt="Saudi Camel Federation Logo" />
    </div>
  );
};

export default LogoSpinner;
