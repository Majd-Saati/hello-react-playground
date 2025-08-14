/* eslint-disable react/prop-types */
import React from "react";
import { Typography, Grid } from "@mui/material";
import PropTypes from "prop-types";
import classes from "./AboutsUsPage.module.css";

const Section = ({ icon: Icon, title, text, img }) => (
  <Grid container my={2} spacing={4} className={classes.sectionContainer}>
    <Grid item xs={12} sm={6} className={classes.textContainer}>
      <img style={{ width: "50%",margin:'1em 0' }} src={img} alt="" />
      <Typography className={classes.title} my={1}>
        <Icon className={classes.icon} />
        <span className={classes.text}>{title}</span>
      </Typography>
      <Typography variant="body1" className={classes.bodyText}>
        {text}
      </Typography>
    </Grid>
  </Grid>
);

Section.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
};

export default Section;
