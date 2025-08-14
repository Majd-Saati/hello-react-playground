/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */
import { useState, useMemo } from "react";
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
import { useSendEmailMutation } from "../../redux/RtkSlices/newsSlice";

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

const EmailForm = () => {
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

  return (
    <>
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
          <Form>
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

            <Box my={1}>
              <Field
                as={BootstrapInput}
                style={{
                  border: '1px solid #ccc',
                  padding: '5px'
                }}
                fullWidth
                name="name"
                placeholder={t("Name")}
                type="text"
                helperText={touched.name && errors.name ? errors.name : ""}
                error={touched.name && Boolean(errors.name)}
              />
            </Box>
            {touched.name && errors.name && (
              <div style={{ color: "red", marginTop: "8px" }}>{errors.name}</div>
            )}
                     <Box my={1}>
              <Field
                as={BootstrapInput}
                style={{
                  border: '1px solid #ccc',
                  padding: '5px'
                }}
                fullWidth
                name="nationalNumber"
                placeholder={t("nationalNumber")}
                type="number"
                helperText={touched.nationalNumber && errors.nationalNumber ? errors.nationalNumber : ""}
                error={touched.nationalNumber && Boolean(errors.nationalNumber)}
              />
            </Box>
            {touched.nationalNumber && errors.nationalNumber && (
              <div style={{ color: "red", marginTop: "8px" }}>{errors.nationalNumber}</div>
            )}
                        <Box my={1}>
              <Field
                as={BootstrapInput}
                style={{
                  border: '1px solid #ccc',
                  padding: '5px'
                }}
                fullWidth
                name="PhoneNumber"
                placeholder={t("PhoneNumber")}
                type="number"
                helperText={touched.PhoneNumber && errors.PhoneNumber ? errors.PhoneNumber : ""}
                error={touched.PhoneNumber && Boolean(errors.PhoneNumber)}
              />
            </Box>
            {touched.PhoneNumber && errors.PhoneNumber && (
              <div style={{ color: "red", marginTop: "8px" }}>{errors.PhoneNumber}</div>
            )}
            <Box my={1}>
              <Field
                as={BootstrapInput}
                style={{
                  border: '1px solid #ccc',
                  padding: '5px'
                }}
                fullWidth
                name="email"
                placeholder={t("Email")}
                type="email"
                helperText={touched.email && errors.email ? errors.email : ""}
                error={touched.email && Boolean(errors.email)}
              />
            </Box>
            {touched.email && errors.email && (
              <div style={{ color: "red", marginTop: "8px" }}>{errors.email}</div>
            )}

   
            <Box my={1}>
              <Field
                as={BootstrapInput}
                style={{
                  border: '1px solid #ccc',
                  padding: '5px'
                }}
                fullWidth
                name="subject"
                placeholder={t("Subject")}
                type="text"
                helperText={touched.subject && errors.subject ? errors.subject : ""}
                error={touched.subject && Boolean(errors.subject)}
              />
            </Box>
            {touched.subject && errors.subject && (
              <div style={{ color: "red", marginTop: "8px" }}>{errors.subject}</div>
            )}
            <Box my={1}>
              <Field
                as={BootstrapInput}
                style={{
                  border: '1px solid #ccc',
                  padding: '5px'
                }}
                fullWidth
                name="message"
                placeholder={t("Message")}
                multiline
                rows={4}
                helperText={touched.message && errors.message ? errors.message : ""}
                error={touched.message && Boolean(errors.message)}
              />
            </Box>
            {touched.message && errors.message && (
              <div style={{ color: "red", marginTop: "8px" }}>{errors.message}</div>
            )}
            <Button
              type="submit"
              variant="contained"
              disabled={isSubmitting}
              style={{ marginTop: "16px", background: "var(--main-color)" }}
            >
              {t("Send")}
            </Button>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default EmailForm;
