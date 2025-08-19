import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Slide,
  IconButton,
  TextField,
  Button,
  Box,
  Typography,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Alert,
  LinearProgress,
} from '@mui/material';
import { styled } from '@mui/system';
import { useTranslation } from 'react-i18next';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Close as CloseIcon,
  Business as BusinessIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Person as PersonIcon,
  Description as DescriptionIcon,
  CloudUpload as UploadIcon,
} from '@mui/icons-material';
import styles from './RegisterInstitutionModal.module.css';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.98) 100%)',
    backdropFilter: 'blur(20px)',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    maxWidth: '800px',
    width: '100%',
    margin: '16px',
    overflow: 'visible',
    position: 'relative',
  },
  '& .MuiDialog-paper::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'linear-gradient(90deg, hsl(var(--main-color)), hsl(var(--sec-color)))',
    borderRadius: '24px 24px 0 0',
  },
}));

const StyledTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
    },
    '&.Mui-focused': {
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
    },
  },
  '& .MuiInputLabel-root': {
    fontWeight: 600,
    color: 'rgba(0, 0, 0, 0.7)',
  },
});

const StyledButton = styled(Button)({
  borderRadius: '12px',
  textTransform: 'none',
  fontWeight: 600,
  padding: '12px 32px',
  fontSize: '16px',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2)',
  },
});

const RegisterInstitutionModal = ({ open, onClose }) => {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const validationSchema = Yup.object({
    institutionName: Yup.string()
      .required(t('Institution name is required'))
      .min(2, t('Institution name must be at least 2 characters')),
    contactPerson: Yup.string()
      .required(t('Contact person name is required'))
      .min(2, t('Contact person name must be at least 2 characters')),
    email: Yup.string()
      .email(t('Please enter a valid email address'))
      .required(t('Email is required')),
    phone: Yup.string()
      .required(t('Phone number is required'))
      .matches(/^[0-9+\-\s()]+$/, t('Please enter a valid phone number')),
    address: Yup.string()
      .required(t('Address is required'))
      .min(10, t('Address must be at least 10 characters')),
    institutionType: Yup.string()
      .required(t('Please select institution type')),
    description: Yup.string()
      .max(500, t('Description must be less than 500 characters')),
    website: Yup.string()
      .url(t('Please enter a valid website URL')),
  });

  const formik = useFormik({
    initialValues: {
      institutionName: '',
      contactPerson: '',
      email: '',
      phone: '',
      address: '',
      institutionType: '',
      description: '',
      website: '',
      services: [],
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsSubmitting(true);
      setSubmitStatus(null);
      
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        console.log('Institution registration data:', values);
        setSubmitStatus('success');
        
        // Reset form after successful submission
        setTimeout(() => {
          formik.resetForm();
          setSubmitStatus(null);
          onClose();
        }, 2000);
        
      } catch (error) {
        console.error('Registration error:', error);
        setSubmitStatus('error');
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  const institutionTypes = [
    { value: 'racing_club', label: t('Racing Club') },
    { value: 'training_center', label: t('Training Center') },
    { value: 'breeding_farm', label: t('Breeding Farm') },
    { value: 'veterinary_clinic', label: t('Veterinary Clinic') },
    { value: 'equipment_supplier', label: t('Equipment Supplier') },
    { value: 'other', label: t('Other') },
  ];

  const availableServices = [
    t('Camel Training'),
    t('Veterinary Services'),
    t('Breeding Services'),
    t('Equipment Supply'),
    t('Transportation'),
    t('Feed Supply'),
    t('Consulting'),
  ];

  const handleServiceToggle = (service) => {
    const currentServices = formik.values.services;
    const updatedServices = currentServices.includes(service)
      ? currentServices.filter(s => s !== service)
      : [...currentServices, service];
    
    formik.setFieldValue('services', updatedServices);
  };

  const handleClose = () => {
    if (!isSubmitting) {
      formik.resetForm();
      setSubmitStatus(null);
      onClose();
    }
  };

  return (
    <StyledDialog
      open={open}
      TransitionComponent={Transition}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      aria-labelledby="register-institution-title"
    >
      <DialogTitle
        id="register-institution-title"
        className={styles.dialogTitle}
      >
        <Box display="flex" alignItems="center" gap={2}>
          <Box className={styles.titleIcon}>
            <BusinessIcon />
          </Box>
          <Box>
            <Typography variant="h5" component="h2" fontWeight="bold">
              {t('Register Your Institution')}
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={0.5}>
              {t('Join the Saudi Camel Racing Federation network')}
            </Typography>
          </Box>
        </Box>
        
        <IconButton
          onClick={handleClose}
          disabled={isSubmitting}
          className={styles.closeButton}
          aria-label={t('Close')}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {isSubmitting && (
        <LinearProgress 
          className={styles.progressBar}
          color="primary"
        />
      )}

      <DialogContent className={styles.dialogContent}>
        {submitStatus === 'success' && (
          <Alert 
            severity="success" 
            className={styles.alert}
            icon={<BusinessIcon />}
          >
            {t('Registration submitted successfully! We will review your application and contact you soon.')}
          </Alert>
        )}

        {submitStatus === 'error' && (
          <Alert 
            severity="error" 
            className={styles.alert}
          >
            {t('There was an error submitting your registration. Please try again.')}
          </Alert>
        )}

        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={3}>
            {/* Institution Details */}
            <Grid item xs={12}>
              <Typography variant="h6" className={styles.sectionTitle}>
                <BusinessIcon className={styles.sectionIcon} />
                {t('Institution Details')}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <StyledTextField
                fullWidth
                name="institutionName"
                label={t('Institution Name')}
                value={formik.values.institutionName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.institutionName && Boolean(formik.errors.institutionName)}
                helperText={formik.touched.institutionName && formik.errors.institutionName}
                disabled={isSubmitting}
                InputProps={{
                  startAdornment: <BusinessIcon className={styles.inputIcon} />,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <StyledTextField
                  select
                  name="institutionType"
                  label={t('Institution Type')}
                  value={formik.values.institutionType}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.institutionType && Boolean(formik.errors.institutionType)}
                  helperText={formik.touched.institutionType && formik.errors.institutionType}
                  disabled={isSubmitting}
                >
                  {institutionTypes.map((type) => (
                    <MenuItem key={type.value} value={type.value}>
                      {type.label}
                    </MenuItem>
                  ))}
                </StyledTextField>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <StyledTextField
                fullWidth
                name="website"
                label={t('Website (Optional)')}
                value={formik.values.website}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.website && Boolean(formik.errors.website)}
                helperText={formik.touched.website && formik.errors.website}
                disabled={isSubmitting}
                placeholder="https://example.com"
              />
            </Grid>

            {/* Contact Information */}
            <Grid item xs={12}>
              <Typography variant="h6" className={styles.sectionTitle}>
                <PersonIcon className={styles.sectionIcon} />
                {t('Contact Information')}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <StyledTextField
                fullWidth
                name="contactPerson"
                label={t('Contact Person Name')}
                value={formik.values.contactPerson}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.contactPerson && Boolean(formik.errors.contactPerson)}
                helperText={formik.touched.contactPerson && formik.errors.contactPerson}
                disabled={isSubmitting}
                InputProps={{
                  startAdornment: <PersonIcon className={styles.inputIcon} />,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <StyledTextField
                fullWidth
                name="email"
                label={t('Email Address')}
                type="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
                disabled={isSubmitting}
                InputProps={{
                  startAdornment: <EmailIcon className={styles.inputIcon} />,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <StyledTextField
                fullWidth
                name="phone"
                label={t('Phone Number')}
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.phone && Boolean(formik.errors.phone)}
                helperText={formik.touched.phone && formik.errors.phone}
                disabled={isSubmitting}
                InputProps={{
                  startAdornment: <PhoneIcon className={styles.inputIcon} />,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <StyledTextField
                fullWidth
                name="address"
                label={t('Address')}
                value={formik.values.address}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.address && Boolean(formik.errors.address)}
                helperText={formik.touched.address && formik.errors.address}
                disabled={isSubmitting}
                InputProps={{
                  startAdornment: <LocationIcon className={styles.inputIcon} />,
                }}
              />
            </Grid>

            {/* Services */}
            <Grid item xs={12}>
              <Typography variant="h6" className={styles.sectionTitle}>
                <DescriptionIcon className={styles.sectionIcon} />
                {t('Services Offered')}
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>
                {t('Select the services your institution provides')}
              </Typography>
              
              <Box className={styles.servicesContainer}>
                {availableServices.map((service) => (
                  <Chip
                    key={service}
                    label={service}
                    onClick={() => handleServiceToggle(service)}
                    color={formik.values.services.includes(service) ? 'primary' : 'default'}
                    variant={formik.values.services.includes(service) ? 'filled' : 'outlined'}
                    className={styles.serviceChip}
                    disabled={isSubmitting}
                  />
                ))}
              </Box>
            </Grid>

            {/* Description */}
            <Grid item xs={12}>
              <StyledTextField
                fullWidth
                multiline
                rows={4}
                name="description"
                label={t('Description (Optional)')}
                placeholder={t('Tell us more about your institution and its specialties...')}
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.description && Boolean(formik.errors.description)}
                helperText={formik.touched.description && formik.errors.description}
                disabled={isSubmitting}
                InputProps={{
                  startAdornment: <DescriptionIcon className={styles.inputIcon} />,
                }}
              />
            </Grid>
          </Grid>
        </form>
      </DialogContent>

      <DialogActions className={styles.dialogActions}>
        <StyledButton
          onClick={handleClose}
          disabled={isSubmitting}
          variant="outlined"
          color="inherit"
        >
          {t('Cancel')}
        </StyledButton>
        
        <StyledButton
          onClick={formik.handleSubmit}
          disabled={isSubmitting || !formik.isValid}
          variant="contained"
          color="primary"
          className={styles.submitButton}
        >
          {isSubmitting ? t('Submitting...') : t('Submit Registration')}
        </StyledButton>
      </DialogActions>
    </StyledDialog>
  );
};

export default RegisterInstitutionModal;