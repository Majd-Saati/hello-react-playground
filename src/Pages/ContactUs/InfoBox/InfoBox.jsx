import { Divider, Typography, Box } from "@mui/material";

// eslint-disable-next-line react/prop-types
const InfoBox = ({ title, desc, Icon }) => {
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: "8px",
        backgroundColor: "#f9f9f9",
        maxWidth: 300,
        mx: "auto",
        textAlign: "start",
      }}
    >
      {" "}
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Icon sx={{ mr: 1, fontSize: 20, color: "var(--main-color)" }} />
        <Typography
          sx={{
            color: "var(--sec-color)",
          }}
          variant="h6"
          component="div"
        >
          {title}
        </Typography>
      </Box>
      <Divider sx={{ mb: 2 }} />
      <Typography
        variant="body2"
        color="textSecondary"
        style={{
          lineHeight: "1.8",
        }}
      >
        {desc}
      </Typography>
    </Box>
  );
};

export default InfoBox;
