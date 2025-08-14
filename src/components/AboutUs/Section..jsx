import { Typography, Grid } from "@mui/material";
import PropTypes from "prop-types";
import classes from "./AboutUs.module.css";

const Section = ({ icon: Icon, title, text, imageFirst, imgSrc }) => (
  <Grid container my={2} spacing={4}>
    {imageFirst && (
      <Grid item xs={12} sm={6} className={classes.imageContainer}>
        <img src={imgSrc} alt={title} />
      </Grid>
    )}
    <Grid item xs={12} sm={6} className={classes.textContainer}>
      <Typography className={classes.title}>
        <Icon className={classes.icon} />
        <span className={classes.text}>{title}</span>
      </Typography>
      <Typography variant="body1">{text}</Typography>
    </Grid>
    {!imageFirst && (
      <Grid item xs={12} sm={6} className={classes.imageContainer}>
        <img src={imgSrc} alt={title} />
      </Grid>
    )}
  </Grid>
);

Section.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  imageFirst: PropTypes.bool,
  imgSrc: PropTypes.string.isRequired,
};

Section.defaultProps = {
  imageFirst: false,
};

export default Section;
