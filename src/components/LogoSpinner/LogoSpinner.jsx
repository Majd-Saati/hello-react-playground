import classes from './logoSpinner.module.css';
import logo from '../../assets/images/logo_new.png';

const LogoSpinner = () => {
  return (
    <div className={classes['center-container']}>
      <img className={classes.mylogo} src={logo} alt="Logo" />
    </div>
  );
};

export default LogoSpinner;
