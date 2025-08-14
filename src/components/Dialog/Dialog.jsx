/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import { Typography, Box, Divider } from "@mui/material";
import { styled } from "@mui/system";
import bg from "../../assets/images/bg.webp";
import { useTranslation } from "react-i18next";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import MonetizationOnOutlinedIcon from "@mui/icons-material/MonetizationOnOutlined";
import CancelIcon from "@mui/icons-material/Cancel"; // Import Cancel icon

// Transition component for the dialog
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

// Styled Dialog component with background image and opacity
const StyledDialog = styled(Dialog)({
  "& .MuiDialog-paper": {
    position: "relative",
    minWidth: "600px", // Increase the dialog width

    overflow: "hidden", // Ensure the pseudo-element does not overflow
  },
  "& .MuiDialog-paper::before": {
    content: '""',
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundImage: `url(${bg})`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    opacity: 0.2,
  },
});

// InfoDialog component
export default function InfoDialog({ open, setOpen, serviceInfo }) {
  // Log the service information to the console
  console.log("serviceInfo", serviceInfo);
  const { t } = useTranslation();

  // Destructure the service information
  const { description, icon, id, is_enabled, title, value } = serviceInfo;

  return (
    <React.Fragment>
      <StyledDialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={() => setOpen(false)}
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle
          sx={{
            textAlign: "center",
            fontWeight: "bold !important",
            fontSize: "20px",
          }}
        >
          {" "}
          {title}
          <Divider />
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-slide-description">
            <Typography gutterBottom>
              <InfoOutlinedIcon
                sx={{
                  verticalAlign: "middle",
                  margin: "0 3px",
                  color: "var(--main-color)",
                }}
              />
              <strong>{t("Service description")}:</strong> {description}
            </Typography>

            {/* <Typography color="textSecondary" gutterBottom>
              {is_enabled === "Y" ? (
                <CheckCircleOutlineIcon
                  sx={{
                    verticalAlign: "middle",
                    margin: "0 3px",
                    color: "var(--main-color)",
                  }}
                />
              ) : (
                <CancelOutlinedIcon
                  sx={{
                    verticalAlign: "middle",
                    margin: "0 3px",
                    color: "var(--main-color)",
                  }}
                />
              )}
              <strong>{t("Enabled")}:</strong>{" "}
              {is_enabled === "Y" ? t("is_Enabled") : t("Not_Enabled")}
            </Typography> */}

            <Typography gutterBottom>
              <MonetizationOnOutlinedIcon
                sx={{
                  verticalAlign: "middle",
                  margin: "0 3px",
                  color: "var(--main-color)",
                }}
              />
              <strong>{t("Value")}:</strong> {value}
            </Typography>
          </DialogContentText>
        </DialogContent>
        <DialogActions
          sx={{
            justifyContent: "end",
          }}
        >
          <Button
            sx={{
              background: "var(--main-color)",
              display: "flex",
              justifyContent: "center",
              gap: "0.4em",
              "&:hover": {
                background: "var(--main-color)",
                opacity: "75%",
              },
            }}
            onClick={() => setOpen(false)}
            variant="contained"
          >
            <CancelIcon />
            {t("Close")}
          </Button>
        </DialogActions>
      </StyledDialog>
    </React.Fragment>
  );
}
