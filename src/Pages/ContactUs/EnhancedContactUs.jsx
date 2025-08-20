import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { Phone, Mail, MapPin, Clock, MessageCircle, Users, Target } from "lucide-react";
import Layout from "../../Layout/MainLayout";
import { Grid } from "@mui/material";
import Map from "../../components/Map/Map";
import EnhancedInfoBox from "./EnhancedInfoBox/EnhancedInfoBox";
import EnhancedEmailForm from "./EnhancedEmailForm";
import "./EnhancedContactUs.css";

const EnhancedContactUs = () => {
  console.log("EnhancedContactUs component is loading!"); // Debug log
  const { t, i18n } = useTranslation();
  const info = useSelector((state) => state.dataSlice.info);
  const [activeSection, setActiveSection] = useState(0);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const isRTL = i18n.language === "ar";

  const contactInfo = [
    {
      title: isRTL ? info?.address?.title_bl : info?.address?.title?.toUpperCase(),
      desc: isRTL ? info?.address?.value_bl : info?.address?.value,
      icon: MapPin,
      color: "blue",
    },
    {
      title: isRTL ? info?.numbers?.title_bl : info?.numbers?.title?.toUpperCase(),
      desc: [
        info?.numbers?.value?.split(";")[0],
        info?.numbers?.value?.split(";")[1]
      ].filter(Boolean),
      icon: Phone,
      color: "green",
    },
    {
      title: t("EMAIL"),
      desc: "info@scrf.sa",
      icon: Mail,
      color: "purple",
    },
    {
      title: t("Business Hours"),
      desc: [
        t("Sunday - Thursday: 8:00 AM - 4:00 PM"),
        t("Friday - Saturday: Closed")
      ],
      icon: Clock,
      color: "orange",
    },
  ];

  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  return (
    <Layout>
      <div className="enhanced-contact">
        {/* Hero Section */}
        <motion.section
          ref={heroRef}
          className="contact-hero"
          style={{ y, opacity }}
        >
          <div className="hero-background">
            <div className="hero-pattern"></div>
            
            {/* Floating Elements */}
            <motion.div
              className="floating-elements"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="floating-element" style={{ top: "20%", left: "10%" }}>
                <MessageCircle size={24} />
              </div>
              <div className="floating-element" style={{ top: "60%", right: "15%" }}>
                <Mail size={20} />
              </div>
              <div className="floating-element" style={{ bottom: "20%", left: "20%" }}>
                <Phone size={18} />
              </div>
            </motion.div>
          </div>

          <div className="hero-content">
            <motion.div
              className="hero-icon"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <MessageCircle size={80} />
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {t("Contact Us")}
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {t("If you have any complaint or suggestion, you can contact us.")}
            </motion.p>
          </div>
        </motion.section>

        {/* Contact Information Section */}
        <section className="contact-info-section">
          <div className="container">
            <motion.div
              className="contact-info-grid"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <EnhancedInfoBox
                    title={item.title}
                    desc={item.desc}
                    icon={item.icon}
                    color={item.color}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Map and Form Section */}
        <section className="contact-form-section">
          <div className="container">
            <motion.div
              className="form-grid"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="map-container"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="map-wrapper">
                  <h3 className="section-title">{t("Our Location")}</h3>
                  <Map />
                </div>
              </motion.div>

              <motion.div
                className="form-container"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="form-wrapper">
                  <h3 className="section-title">{t("Send us a Message")}</h3>
                  <EnhancedEmailForm />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default EnhancedContactUs;