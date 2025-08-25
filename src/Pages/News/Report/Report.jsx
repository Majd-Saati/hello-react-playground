/* eslint-disable react/prop-types */
import { Card, CardMedia, CardContent, Typography, Box } from "@mui/material";
import { makeStyles } from "@material-ui/core";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",
    flexDirection: "column", // default to column for small screens
    borderRadius: "10px",
    margin: "1em 0",
    border: "1px solid #eeeeee",
    boxShadow: "none !important",
    [theme.breakpoints.up("md")]: {
      flexDirection: "row", // switch to row for medium screens and up
    },
  },
  media: {
    width: "100%", // full width for small screens
    height: 200,

    [theme.breakpoints.up("md")]: {
      width: 400, // fixed width for medium screens and up
      height: 300,
    },
  },
  cardContent: {
    display: "flex",
    flex: 1,
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "1rem", // padding for small screens
    cursor: "pointer",
    "&:hover": {
      color: "var(--main-color)",
      transition: "var(--main-transition)",
    },
    [theme.breakpoints.up("md")]: {
      paddingLeft: "3rem", // increased padding for medium screens and up
    },
  },
  title: {
    lineHeight: "1.9",
    fontSize: "1.25rem",
    [theme.breakpoints.up("md")]: {
      fontSize: "1.5rem",
    },
    [theme.breakpoints.up("lg")]: {
      fontSize: "1.75rem",
    },
  },
  description: {
    fontSize: "0.875rem",
    lineHeight: "1.6",
    [theme.breakpoints.up("md")]: {
      fontSize: "1rem",
    },
    [theme.breakpoints.up("lg")]: {
      fontSize: "1.125rem",
    },
  },
  content: {
    fontSize: "0.875rem",
    lineHeight: "1.8",
    [theme.breakpoints.up("md")]: {
      fontSize: "1rem",
    },
    [theme.breakpoints.up("lg")]: {
      fontSize: "1.125rem",
    },
  },
  news: {
    color: "var(--main-color)",
    fontWeight: "600",
    fontSize: "0.75rem",
    letterSpacing: "0.5px",
    textTransform: "uppercase",
    [theme.breakpoints.up("md")]: {
      fontSize: "0.875rem",
    },
    [theme.breakpoints.up("lg")]: {
      fontSize: "1rem",
    },
    "&:hover": {
      color: "var(--sec-color)",
      transition: "var(--main-transition)",
    },
  },
  date: {
    display: "flex",
    justifyContent: "flex-end",
    fontWeight: 500,
    color: "#8d8585",
    marginTop: "auto",
    fontSize: "0.75rem",
    [theme.breakpoints.up("md")]: {
      fontSize: "0.875rem",
    },
    [theme.breakpoints.up("lg")]: {
      fontSize: "1rem",
    },
  },
}));

// eslint-disable-next-line react/prop-types
const Report = ({
  id,
  key,
  image,
  title,
  description,
  date,
  content,
  author_name,
  file_blob,
  file_mime_type,
  file_name,
}) => {
  let article = {
    id,
    author_name,
    title,
    content,
    description,
    publish_date: date,
    file_blob,
    file_mime_type,
    file_name,
    img: image,
  };
  const { t } = useTranslation();
  const classes = useStyles();

  return (
    <Link to={`/news/${id}`} state={{ article }}>
      <Card boxShadow="none" className={classes.root}>
        <CardMedia
          style={{ 
            backgroundSize: image && image.trim() !== "" ? "cover" : "contain",
            backgroundColor: image && image.trim() !== "" ? "transparent" : "#f0f4f8",
            backgroundImage: image && image.trim() !== "" ? `url(${image})` : "linear-gradient(135deg, #e8f3f1 0%, #d4eeea 50%, #c0e8e1 100%)",
            position: "relative"
          }}
          className={classes.media}
          image={image && image.trim() !== "" ? image : undefined}
          title={title}
        />
        <CardContent className={classes.cardContent}>
          <Box>
            <Typography
              gutterBottom
              className={classes.news}
              variant="span"
              component="span"
            >
              {t("NEWS")}
            </Typography>
            <Typography
              gutterBottom
              className={classes.title}
              variant="h5"
              component="h2"
            >
              {title}
            </Typography>
            <Typography
              gutterBottom
              className={classes.description}
              component="p"
            >
              {description}
            </Typography>

            <Typography
              className={classes.content}
              color="textSecondary"
              component="p"
              style={{ marginTop: "1rem" }}
            >
              {content.length > 500
                ? `${content.substring(0, 500)}...`
                : content}
            </Typography>
          </Box>
          <Box>
            {/* <Divider my={3} /> */}
            <Typography mt={1} variant="body2" className={classes.date}>
              {date}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Link>
  );
};

export default Report;
