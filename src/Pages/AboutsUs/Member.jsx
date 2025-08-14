import React from "react";
import { Card, CardContent, CardMedia, Typography, Box } from "@mui/material";
import PropTypes from "prop-types";
import styles from "./AboutsUsPage.module.css";
import memberImg from "../../assets/images/footerImages/f1.webp";

const Member = ({ name, position,imgSrc }) => {
  return (
    <Card className={styles.memberCard}>
      <CardMedia component="img" image={imgSrc} alt={name} />
      <CardContent>
        <Typography variant="h6" component="div" className={styles.memberName}>
          {name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {position}
        </Typography>
      </CardContent>
    </Card>
  );
};

Member.propTypes = {
  name: PropTypes.string.isRequired,
  position: PropTypes.string.isRequired,
  imgSrc: PropTypes.string.isRequired,
};

export default Member;
