/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import {
  Button,
  Snackbar,
  Alert,
  Box,
  InputBase,
  FormControl,
} from "@mui/material";
import emailjs from "emailjs-com";
import { styled } from "@material-ui/core";
import { useTranslation } from "react-i18next";
import Select from "react-select";
import { customStyles } from "../../util/util";
import { Send, User, Mail, Phone, MessageSquare, Hash, FileText } from "lucide-react";
import { useSendEmailMutation } from "../../redux/RtkSlices/newsSlice";
import "./EnhancedEmailForm.css";

// English validation schema
const EmailSchema = Yup.object().shape({
  // department: Yup.string().required("Department is required"),
  name: Yup.string().required("Name is required"),
  nationalNumber: Yup.string().required("National number is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  subject: Yup.string().required("Subject is required"),
  PhoneNumber: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]{7,15}$/, "Invalid phone number"),
  message: Yup.string().required("Message is required"),
});

// Arabic validation schema
const arEmailSchema = Yup.object().shape({
  // department: Yup.string().required("حقل القسم مطلوب"),
  name: Yup.string()
    .required("حقل الاسم  مطلوب"),
  nationalNumber: Yup.string()
    .required("حقل رقم الهوية مطلوب"),
  email: Yup.string()
    .email("بريد الكتروني غير صالح")
    .required("حقل البريد الالكتروني مطلوب"),
  subject: Yup.string().required("حقل العنوان مطلوب"),
  PhoneNumber: Yup.string()
    .required("حقل رقم الجوال مطلوب")
    .matches(/^[0-9]{7,15}$/, "رقم الجوال غير صالح"),

  message: Yup.string().required("حقل الرسالة مطلوب"),
});

// Styled input component
const BootstrapInput = styled(InputBase)(({ theme }) => ({
  "label + &": {
    marginTop: theme.spacing(3),
  },
  "& .MuiInputBase-input": {
    borderRadius: 4,
    position: "relative",
    border: "1px solid",
    borderColor: "#ccc",
    fontSize: 16,
    width: "100%",
    padding: "10px 12px",
    transition: theme.transitions.create(["border-color", "background-color", "box-shadow"]),
    fontFamily: [
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(","),
    "&:focus": {
      borderColor: "var(--main-color)",
    },
  },
}));

// Enhanced input component for styling
const EnhancedInput = styled(InputBase)(({ theme }) => ({
  "& .MuiInputBase-input": {
    borderRadius: 12,
    position: "relative",
    border: "2px solid #e5e7eb",
    fontSize: 16,
    width: "100%",
    padding: "16px 20px",
    paddingLeft: "50px",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    fontFamily: [
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
    ].join(","),
    backgroundColor: "#f9fafb",
    "&:focus": {
      borderColor: "var(--main-color)",
      backgroundColor: "white",
      boxShadow: "0 0 0 3px rgba(197, 143, 57, 0.1)",
    },
    "&:hover": {
      borderColor: "#d1d5db",
      backgroundColor: "white",
    },
  },
}));

const EnhancedEmailForm = () => {
  const { t, i18n } = useTranslation();
  const [sendEmail] = useSendEmailMutation();

  const validationSchema = useMemo(() => {
    return i18n.language === "ar" ? arEmailSchema : EmailSchema;
  }, [i18n.language]);

  const options = [
    { value: "Suggestions and Complaints Department", label: t("Suggestions_Complaints") },
    { value: "Media Department", label: t("Media_Department") },
  ];

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState("success");

  const handleClose = () => setOpen(false);

  const formFields = [
    { name: "name", placeholder: t("Name"), icon: User, type: "text" },
    { name: "nationalNumber", placeholder: t("nationalNumber"), icon: Hash, type: "number" },
    { name: "PhoneNumber", placeholder: t("PhoneNumber"), icon: Phone, type: "number" },
    { name: "email", placeholder: t("Email"), icon: Mail, type: "email" },
    { name: "subject", placeholder: t("Subject"), icon: FileText, type: "text" },
  ];

  return (
    <div className="enhanced-email-form">
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
      >
        <Alert onClose={handleClose} severity={severity}>
          {message}
        </Alert>
      </Snackbar>

      <Formik
        initialValues={{
          department: "Suggestions and Complaints Department",

          name: "",
          nationalNumber: "",
          email: "",

          subject: "", message: "", PhoneNumber: ""
        }}
        validationSchema={validationSchema}
        onSubmit={async (values, { setSubmitting, resetForm }) => {
          console.log('values', values);

          const body = {
            email: "info@scrf.sa", // Receiver
            // subject: values.subject,
            // email: "magdsaati2@gmail.com", // Receiver
            mail_body: `
  <html lang="${i18n.language}" dir="${i18n.language === 'ar' ? 'rtl' : 'ltr'}">
    <head>
      <meta charset="UTF-8" />
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { padding: 20px; }
        .field { margin-bottom: 10px; }
        .label { font-weight: bold; }
        .message-content { margin-${i18n.language === "ar" ? "right" : "left"}: 10px; white-space: pre-line; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="field">
          <span class="label">${("Name")}:</span> ${values.name}
        </div>
         <div class="field">
          <span class="label">${("ID number")}:</span> ${values.nationalNumber}
        </div>
        
        <div class="field">
          <span class="label">${("Phone Number")}:</span> ${values.PhoneNumber}
        </div>
        <div class="field">
          <span class="label">${("Email")}:</span> ${values.email}
        </div>
        <div class="field">
          <span class="label">${("Department")}:</span> ${values.department}
        </div>
        <div class="field">
          <span class="label">${("Message")}:</span>
          <div class="message-content">
            ${values.message.replace(/\n/g, "<br/>")}
          </div>
        </div>
      </div>
    </body>
  </html>
`


          };

          try {
            await sendEmail({ headers: { "Content-Type": "application/json" }, body }).unwrap();
            setMessage(t("Email sent successfully"));
            setSeverity("success");
            setOpen(true);
            resetForm();
          } catch (error) {
            setMessage(t("Failed to send email"));
            setSeverity("error");
            setOpen(true);
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting, touched, errors, setFieldValue }) => (
          <Form className="form-container">
            {/* <FormControl fullWidth variant="outlined" margin="normal">
              <Select
                options={options}
                onChange={(option) => setFieldValue("department", option.value)}
                placeholder={t("Department")}
                name="department"
                styles={customStyles}
              />
              {touched.department && errors.department && (
                <div style={{ color: "red", marginTop: "8px" }}>{errors.department}</div>
              )}
            </FormControl> */}

            <motion.div
              className="form-field"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="input-wrapper">
                <div className="input-icon">
                  <User size={20} />
                </div>
                <Field
                  as={EnhancedInput}
                  fullWidth
                  name="name"
                  placeholder={t("Name")}
                  type="text"
                  helperText={touched.name && errors.name ? errors.name : ""}
                  error={touched.name && Boolean(errors.name)}
                />
              </div>
              {touched.name && errors.name && (
                <motion.div
                  className="error-message"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {errors.name}
                </motion.div>
              )}
            </motion.div>

            <motion.div
              className="form-field"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <div className="input-wrapper">
                <div className="input-icon">
                  <Hash size={20} />
                </div>
                <Field
                  as={EnhancedInput}
                  fullWidth
                  name="nationalNumber"
                  placeholder={t("nationalNumber")}
                  type="number"
                  helperText={touched.nationalNumber && errors.nationalNumber ? errors.nationalNumber : ""}
                  error={touched.nationalNumber && Boolean(errors.nationalNumber)}
                />
              </div>
              {touched.nationalNumber && errors.nationalNumber && (
                <motion.div
                  className="error-message"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {errors.nationalNumber}
                </motion.div>
              )}
            </motion.div>

            <motion.div
              className="form-field"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <div className="input-wrapper">
                <div className="input-icon">
                  <Phone size={20} />
                </div>
                <Field
                  as={EnhancedInput}
                  fullWidth
                  name="PhoneNumber"
                  placeholder={t("PhoneNumber")}
                  type="number"
                  helperText={touched.PhoneNumber && errors.PhoneNumber ? errors.PhoneNumber : ""}
                  error={touched.PhoneNumber && Boolean(errors.PhoneNumber)}
                />
              </div>
              {touched.PhoneNumber && errors.PhoneNumber && (
                <motion.div
                  className="error-message"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {errors.PhoneNumber}
                </motion.div>
              )}
            </motion.div>

            <motion.div
              className="form-field"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              <div className="input-wrapper">
                <div className="input-icon">
                  <Mail size={20} />
                </div>
                <Field
                  as={EnhancedInput}
                  fullWidth
                  name="email"
                  placeholder={t("Email")}
                  type="email"
                  helperText={touched.email && errors.email ? errors.email : ""}
                  error={touched.email && Boolean(errors.email)}
                />
              </div>
              {touched.email && errors.email && (
                <motion.div
                  className="error-message"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {errors.email}
                </motion.div>
              )}
            </motion.div>

            <motion.div
              className="form-field"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <div className="input-wrapper">
                <div className="input-icon">
                  <FileText size={20} />
                </div>
                <Field
                  as={EnhancedInput}
                  fullWidth
                  name="subject"
                  placeholder={t("Subject")}
                  type="text"
                  helperText={touched.subject && errors.subject ? errors.subject : ""}
                  error={touched.subject && Boolean(errors.subject)}
                />
              </div>
              {touched.subject && errors.subject && (
                <motion.div
                  className="error-message"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {errors.subject}
                </motion.div>
              )}
            </motion.div>

            <motion.div
              className="form-field"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
            >
              <div className="input-wrapper textarea-wrapper">
                <div className="input-icon">
                  <MessageSquare size={20} />
                </div>
                <Field
                  as={EnhancedInput}
                  fullWidth
                  name="message"
                  placeholder={t("Message")}
                  multiline
                  rows={4}
                  helperText={touched.message && errors.message ? errors.message : ""}
                  error={touched.message && Boolean(errors.message)}
                />
              </div>
              {touched.message && errors.message && (
                <motion.div
                  className="error-message"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {errors.message}
                </motion.div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              <Button
                type="submit"
                variant="contained"
                disabled={isSubmitting}
                className="submit-button"
                style={{ marginTop: "16px", background: "var(--main-color)" }}
              >
                {t("Send")}
              </Button>
            </motion.div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default EnhancedEmailForm;