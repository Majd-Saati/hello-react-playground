import PropTypes from "prop-types";
import classes from "./Heading.module.css";
import { Box } from "@mui/material";
// import sordImg from "../../assets/images/sord.png";
const Heading = ({ title, subTitle }) => {
  return (
    <Box mb={4}>
      <h1 className={classes.heading}>{title}</h1>
      <p>{subTitle}</p>
      {/* <img className={classes.sord} src={sordImg} /> */}
    </Box>
  );
};

Heading.propTypes = {
  title: PropTypes.string,
  subTitle: PropTypes.string,
};

export default Heading;
