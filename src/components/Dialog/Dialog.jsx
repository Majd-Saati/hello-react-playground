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
import { Typography, Box, Divider, Chip, Avatar } from "@mui/material";
import { styled } from "@mui/system";
import { useTranslation } from "react-i18next";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import MonetizationOnOutlinedIcon from "@mui/icons-material/MonetizationOnOutlined";
import CancelIcon from "@mui/icons-material/Cancel";
import CloseIcon from "@mui/icons-material/Close";
import { IconButton } from "@mui/material";
import styles from "./Dialog.module.css";

// Transition component for the dialog
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

// Styled Dialog component with modern design
const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.2)',
    maxWidth: '520px',
    width: '90%',
    margin: '20px',
    overflow: 'hidden',
    position: 'relative',
  },
  '& .MuiDialog-paper::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '3px',
    background: 'linear-gradient(90deg, hsl(var(--main-color)), hsl(var(--sec-color)))',
  },
  '& .MuiBackdrop-root': {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    backdropFilter: 'blur(8px)',
  },
}));

// InfoDialog component
export default function InfoDialog({ open, setOpen, serviceInfo }) {
  console.log("serviceInfo", serviceInfo);
  const { t } = useTranslation();

  // Destructure the service information
  const { description, icon, id, is_enabled, title, value } = serviceInfo;

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <React.Fragment>
      <StyledDialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        aria-describedby="service-dialog-description"
        className={styles.dialog}
      >
        <DialogTitle className={styles.dialogTitle}>
          <Box className={styles.titleContainer}>
            <Box className={styles.iconContainer}>
              {icon && (
                <Avatar 
                  src={icon} 
                  alt={title}
                  className={styles.serviceIcon}
                  variant="rounded"
                />
              )}
            </Box>
            <Box className={styles.titleContent}>
              <Typography variant="h5" component="h2" className={styles.title}>
                {title}
              </Typography>
              <Chip
                icon={is_enabled ? <CheckCircleOutlineIcon /> : <CancelOutlinedIcon />}
                label={is_enabled ? t("is_Enabled") : t("Not_Enabled")}
                color={is_enabled ? "success" : "error"}
                variant="outlined"
                size="small"
                className={styles.statusChip}
              />
            </Box>
          </Box>
          
          <IconButton
            onClick={handleClose}
            className={styles.closeButton}
            aria-label={t("Close")}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <Divider className={styles.divider} />

        <DialogContent className={styles.dialogContent}>
          <DialogContentText 
            id="service-dialog-description"
            className={styles.contentText}
          >
            <Box className={styles.infoSection}>
              <Box className={styles.infoItem}>
                <InfoOutlinedIcon className={styles.infoIcon} />
                <Box>
                  <Typography variant="subtitle2" className={styles.infoLabel}>
                    {t("service_description")}
                  </Typography>
                  <Typography variant="body1" className={styles.infoValue}>
                    {description || t("No description available")}
                  </Typography>
                </Box>
              </Box>

              {value && (
                <Box className={styles.infoItem}>
                  <MonetizationOnOutlinedIcon className={styles.infoIcon} />
                  <Box>
                    <Typography variant="subtitle2" className={styles.infoLabel}>
                      {t("Value")}
                    </Typography>
                    <Typography variant="body1" className={styles.infoValue}>
                      {value}
                    </Typography>
                  </Box>
                </Box>
              )}
            </Box>
          </DialogContentText>
        </DialogContent>

        <DialogActions className={styles.dialogActions}>
          <Button
            onClick={handleClose}
            variant="contained"
            color="primary"
            className={styles.closeActionButton}
            startIcon={<CloseIcon />}
          >
            {t("Close")}
          </Button>
        </DialogActions>
      </StyledDialog>
    </React.Fragment>
  );
}
