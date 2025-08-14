import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Divider,
  Box,
  Button,
} from "@mui/material";
import { makeStyles } from "@material-ui/core";
import { CiCalendarDate } from "react-icons/ci";
const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",
    flexDirection: "column", // default to column for small screens
    margin: "1em 0",
    boxShadow: "none !important",
    [theme.breakpoints.up("md")]: {
      flexDirection: "row", // switch to row for medium screens and up
    },
  },
  dateTitle: {
    marginBottom: "2rem",
    color: "#000",
  },
  media: {
    width: "100%", // full width for small screens
    height: 100,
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
  desc:{
    lineHeight:'2'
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

const EventCard = ({ image, title, description, date }) => {
  const classes = useStyles();

  return (
    <Box p={3}>
      <Box>
        <Typography className={classes.dateTitle} variant="h4" component="h4">
          April 2024
        </Typography>
      </Box>
      <Card boxShadow="none" className={classes.root}>
        <CardMedia className={classes.media} image={image} title={title} />
        <CardContent className={classes.content}>
          <Box>
            <Typography
              gutterBottom
              className={classes.news}
              variant="span"
              component="span"
            >
              EVENTS
            </Typography>
            <Typography
              gutterBottom
              lineHeight={1.9}
              variant="h4"
              component="h2"
            >
              {title?.length > 50 ? `${title?.substring(0, 50)}...` : title}
            </Typography>
            <Typography
              variant="h5"
              lineHeight={1.9}
              gutterBottom
              color="textSecondary"
              component="p"
            >
              <CiCalendarDate /> April 10,2024 - Septemper 10,2024
            </Typography>
            <Typography
            className={classes.desc}
              variant="body2"
              gutterBottom
              color="textSecondary"
              component="p"
            >
              {description?.length > 500
                ? `${description?.substring(0, 500)}...`
                : description}
            </Typography>
          </Box>
          <Box className={classes.date}>
            <Button variant="outlined" color="secondary" mt={2}>
              More info
            </Button>
          </Box>
        </CardContent>
      </Card>{" "}
    </Box>
  );
};

export default EventCard;
