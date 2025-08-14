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
  content: {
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
  },
  news: {
    color: "var(--main-color)",
    fontWeight: "500",
    fontSize: "12px",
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
          style={{ backgroundSize: "contain" }}
          className={classes.media}
          image={image}
          title={title}
        />
        <CardContent className={classes.content}>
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
              lineHeight={1.9}
              variant="h5"
              component="h2"
              style={{ lineHeight: "1.8" }}
            >
              {title}
            </Typography>
            <Typography
              gutterBottom
              variant="body2"
              lineHeight={1.9}
              component="p"
            >
              {description}
            </Typography>

            <Typography
              my={3}
              variant="body2"
              sx={{ lineHeight: "2 !important" }}
              color="textSecondary"
              component="p"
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
