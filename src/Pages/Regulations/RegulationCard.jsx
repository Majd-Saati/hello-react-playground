import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
} from "@mui/material";
import pdfImg from "../../../src/assets/images/pdfImg.png";

const RegulationCard = ({ t, title, downloadLink }) => {
  return (
    <Card
      sx={{
        maxWidth: 345,
        flex:'1',
        cursor: "pointer",
        textAlign: "center",
        boxShadow: 3,
        borderRadius: 2,
        padding: "1em",
        background: "#cccccc61",
        transition: "transform 0.2s ease-in-out",
        "&:hover": {
          transform: "scale(1.05)",
        },
      }}
    >
      <CardMedia
        component="img"
        height="160"
        image={pdfImg}
        alt="PDF icon"
        sx={{ padding: "10px", objectFit: "contain" }}
      />
      <CardContent>
        <Typography variant="h6" component="div">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {/* Click edit to change this text. Lorem ipsum dolor sit amet, */}
        </Typography>
      </CardContent>
      <Button
        variant="contained"
        sx={{
          marginBottom: "10px",
          background: "var(--main-color)",
          fontWeight: "bold",
          "&:hover": {
            background: "var(--main-color)",
          },
        }}
        onClick={() => window.open(downloadLink, '_blank')}
      >
        {t("Download")}
      </Button>
    </Card>
  );
};

export default RegulationCard;
